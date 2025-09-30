import z from 'zod'
import { api } from '../lib/axios'

export type redirectUrlRequest = {
	shortSlug: string
}

const redirectUrlResponseSchema = z.object({
	originalUrl: z.url()
})

export async function redirectUrl({ shortSlug }: redirectUrlRequest) {
	const response = await api.get(shortSlug)

	return redirectUrlResponseSchema.parse(response.data)
}
