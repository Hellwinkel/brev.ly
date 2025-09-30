import { zodResolver } from '@hookform/resolvers/zod'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { AxiosError } from 'axios'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import z from 'zod'
import { createShortUrl } from '../api/create-short-url'
import { getUserId } from '../helpers/get-user-id'
import { Input } from './Input'

const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL.trim()
const PREFIX = `${FRONTEND_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '')}/`

const shortSlugSchema = z
	.string()
	.min(3, 'A slug deve ter pelo menos 3 caracteres')
	.max(30, 'A slug deve ter no máximo 30 caracteres')
	.regex(/^[a-z0-9-]+$/i, 'Use apenas letras, números ou hífens')

const createLinkFormSchema = z.object({
	originalUrl: z.url('Insira uma URL válida'),
	shortSlug: z
		.string()
		.trim()
		.refine(val => (PREFIX ? val.startsWith(PREFIX) : true), {
			message: `O campo deve iniciar com ${PREFIX}`
		})
		.transform(val => (val.startsWith(PREFIX) ? val.slice(PREFIX.length) : val))
		.pipe(shortSlugSchema)
})

type createLinkForm = z.infer<typeof createLinkFormSchema>

type createLinkMutation = createLinkForm & {
	userId: string
}

export function CreateLinkForm() {
	const {
		register,
		handleSubmit,
		reset,
		formState: { errors, isSubmitting }
	} = useForm<createLinkForm>({
		defaultValues: {
			originalUrl: '',
			shortSlug: PREFIX
		},
		resolver: zodResolver(createLinkFormSchema)
	})

	const qc = useQueryClient()
	const { mutate } = useMutation({
		mutationFn: async ({ userId, originalUrl, shortSlug }: createLinkMutation) => {
			await createShortUrl({ userId, originalUrl, shortSlug })
		},
		onSuccess: () => {
			toast.success('Link criado com sucesso')
			qc.invalidateQueries({ queryKey: ['links'] })
			reset()
		},
		onError: error => {
			toast.error(
				error instanceof AxiosError
					? error.response?.data?.message
					: 'Falha ao criar o link. Tente novamente mais tarde.'
			)
		}
	})

	async function handleCreateLink({ originalUrl, shortSlug }: createLinkForm) {
		const userId = getUserId()
		mutate({ userId, originalUrl, shortSlug })
	}

	return (
		<section className="content-container p-6 md:p-8 md:col-span-4">
			<h2 className="title-lg mb-6">Novo link</h2>

			<form className="flex flex-col gap-4" onSubmit={handleSubmit(handleCreateLink)}>
				<Input
					type="text"
					placeholder="www.exemplo.com.br"
					label="Link original"
					error={errors.originalUrl?.message}
					disabled={isSubmitting}
					{...register('originalUrl')}
				/>
				<Input
					type="text"
					label="Link encurtado"
					error={errors.shortSlug?.message}
					disabled={isSubmitting}
					{...register('shortSlug')}
				/>
				<button
					type="submit"
					disabled={isSubmitting}
					className="w-full bg-blue-base text-white rounded-lg px-4 py-3.5 mt-2 text-sm font-medium transition-colors disabled:opacity-50 not-[:disabled]:hover:bg-blue-dark not-[:disabled]:cursor-pointer"
				>
					Salvar link
				</button>
			</form>
		</section>
	)
}
