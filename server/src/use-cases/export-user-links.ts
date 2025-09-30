import { Upload } from '@aws-sdk/lib-storage'
import { stringify } from 'csv-stringify'
import { randomUUID } from 'node:crypto'
import { PassThrough, Transform } from 'node:stream'
import { pipeline } from 'node:stream/promises'
import { env } from '../env'
import { HttpError } from '../http/errors/http-error'
import { r2 } from '../lib/aws-client-s3'
import { logger } from '../lib/pino'
import type { LinksRepository } from '../repositories/links-repository'

type ExportUserLinksUseCaseRequest = {
  userId: string
}

export class ExportUserLinksUseCase {
  private linksRepository: LinksRepository

  constructor(linksRepository: LinksRepository) {
    this.linksRepository = linksRepository
  }

  async execute({ userId }: ExportUserLinksUseCaseRequest) {
    const cursor = this.linksRepository.exportUserLinks(userId)

    const csvStringifier = stringify({
      delimiter: ',',
      header: true,
      columns: [
        { key: 'short_slug', header: 'Slug encurtada' },
        { key: 'original_url', header: 'URL original' },
        { key: 'access_count', header: 'Número de acessos' },
        { key: 'created_at', header: 'Data de criação' },
      ],
      cast: {
        date: (value: Date) =>
          new Intl.DateTimeFormat('pt-BR', {
            hour: '2-digit',
            minute: '2-digit',
            day: '2-digit',
            month: '2-digit',
            year: '2-digit',
          }).format(new Date(value)),
      },
    })

    const flattenChunks = new Transform({
      objectMode: true,
      transform(chunks: unknown[], _, callback) {
        for (const chunk of chunks) {
          this.push(chunk)
        }
        callback()
      },
    })

    const uniqueFileName = `downloads/${randomUUID()}-relatorio.csv`
    const uploadStream = new PassThrough()

    // Adiciona BOM UTF-8 no início do CSV
    uploadStream.write('\uFEFF')

    const upload = new Upload({
      client: r2,
      params: {
        Bucket: env.CLOUDFLARE_BUCKET,
        Key: uniqueFileName,
        Body: uploadStream,
        ContentType: 'text/csv; charset=utf-8',
      },
    })

    try {
      const pipelinePromise = pipeline(cursor, flattenChunks, csvStringifier, uploadStream)
      const uploadPromise = upload.done()

      await Promise.all([pipelinePromise, uploadPromise])

      const fileUrl = new URL(uniqueFileName, env.CLOUDFLARE_PUBLIC_URL).toString()

      return { url: fileUrl }
    } catch (error) {
      logger.error({ error, userId }, 'Falha ao exportar links de usuário')

      await upload.abort()
      throw new HttpError('Não foi possível gerar o relatório. Tente novamente mais tarde.', 502)
    }
  }
}
