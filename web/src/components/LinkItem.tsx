import { CopyIcon, TrashIcon } from '@phosphor-icons/react'
import { useMutation, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { deleteLinkById } from '../api/delete-link-by-id'
import { env } from '../env'
import { getUserId } from '../helpers/get-user-id'
import { Button } from './Button'

const FRONTEND_URL = import.meta.env.VITE_FRONTEND_URL.trim()
const PREFIX = `${FRONTEND_URL.replace(/^https?:\/\//, '').replace(/\/+$/, '')}/`

type LinkItemProps = {
	linkId: string
	originalUrl: string
	shortSlug: string
	accessCount?: number
}

type DeleteLinkParams = {
	userId: string
	linkId: string
}

export function LinkItem({ linkId, originalUrl, shortSlug, accessCount }: LinkItemProps) {
	const qc = useQueryClient()

	const { mutate, isPending } = useMutation({
		mutationFn: async ({ userId, linkId }: DeleteLinkParams) => {
			await deleteLinkById({ userId, linkId })
		},
		onSuccess: () => {
			qc.invalidateQueries({ queryKey: ['links'] })
			toast.success('Link excluído com sucesso')
		},
		onError: () => {
			toast.error('Erro ao excluir o link')
		}
	})

	const handleCopyLink = async () => {
		try {
			await navigator.clipboard.writeText(`${env.VITE_FRONTEND_URL}/${shortSlug}`)
			toast.success('Link copiado para a área de transferência')
		} catch {
			toast.error('Falha ao copiar o link')
		}
	}

	const handleDeleteLink = () => {
		const userId = getUserId()

		if (!userId) {
			toast.error('Falha ao recuperar usuário')
			return
		}

		if (window.confirm('Tem certeza que deseja excluir este link?')) {
			mutate({ userId: userId, linkId })
		}
	}

	return (
		<div
			data-loading={isPending}
			className="grid grid-cols-[1fr_auto_auto] gap-4 md:gap-5 items-center py-4 border-t transition-opacity border-grayscale-200 data-[loading=true]:opacity-70 data-[loading=true]:pointer-events-none data-[loading=true]:touch-none"
		>
			<div className="grid grid-cols-1 gap-1 w-full">
				<a
					href={`${env.VITE_FRONTEND_URL}/${shortSlug}`}
					target="_blank"
					className="text-sm font-semibold text-blue-base w-fit max-w-full truncate transition-colors hover:text-blue-dark"
				>
					{`${PREFIX + shortSlug}`}
				</a>
				<a
					href={originalUrl}
					target="_blank"
					className="text-xs text-grayscale-500 w-fit max-w-full truncate transition-opacity hover:opacity-75"
				>
					{originalUrl}
				</a>
			</div>

			<p className="text-xs text-grayscale-500 text-center">
				{accessCount ? `${accessCount} ${accessCount === 1 ? 'acesso' : 'acessos'}` : '0 acessos'}
			</p>

			<div className="flex gap-1 flex-nowrap">
				<Button type="button" title="Copiar link" onClick={handleCopyLink} disabled={isPending}>
					<CopyIcon size={16} className="text-grayscale-600" />
				</Button>

				<Button
					type="button"
					title="Excluir link"
					onClick={() => handleDeleteLink()}
					disabled={isPending}
				>
					<TrashIcon size={16} className="text-grayscale-600" />
				</Button>
			</div>
		</div>
	)
}
