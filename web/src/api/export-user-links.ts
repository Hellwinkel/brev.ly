import { api } from '../lib/axios'
import { exportUserLinksSchema } from './schemas/link'

export type exportUserLinksParamsSchema = {
	userId: string
}

export async function exportUserLinks({ userId }: exportUserLinksParamsSchema) {
	const response = await api.get(`/links/export/${userId}`)

	return exportUserLinksSchema.parse(response.data)
}
