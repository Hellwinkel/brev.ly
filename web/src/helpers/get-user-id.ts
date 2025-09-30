// Como a aplicação não possui autenticação, será utilizado um ID salvo no localStorage do navegador
import { v4 as uuidv4, validate as validateUuid } from 'uuid'
import z from 'zod'

const STORAGE_KEY = 'brevly-user-id'

const userIdSchema = z.uuid().nullable()

export function getUserId() {
	let userId = userIdSchema.parse(localStorage.getItem(STORAGE_KEY))

	if (!userId || !validateUuid(userId)) {
		userId = uuidv4()
		localStorage.setItem(STORAGE_KEY, userId)
	}

	return userId
}
