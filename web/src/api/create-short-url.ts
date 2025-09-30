import { api } from '../lib/axios'
import { linkSchema } from './schemas/link'

export type createShortUrlRequestBody = {
	userId: string
	originalUrl: string
	shortSlug: string
}

export async function createShortUrl({
	userId,
	originalUrl,
	shortSlug
}: createShortUrlRequestBody) {
	const response = await api.post('/links', {
		userId,
		originalUrl,
		shortSlug
	})

	return linkSchema.parse(response.data)
}
