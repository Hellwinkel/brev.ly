import { api } from '../lib/axios'
import { linksListSchema } from './schemas/link'

export type listUserUrlsParamsSchema = {
	userId: string
}

export async function listUserUrls({ userId }: listUserUrlsParamsSchema) {
	const response = await api.get(`/links/${userId}`)

	return linksListSchema.parse(response.data)
}
