import { api } from '../lib/axios'

export type deleteLinkByIdBodySchema = {
	userId: string
	linkId: string
}

export async function deleteLinkById({ userId, linkId }: deleteLinkByIdBodySchema) {
	await api.delete('/links', {
		data: {
			userId,
			linkId
		}
	})
}
