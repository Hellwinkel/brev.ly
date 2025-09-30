import { ArrowsClockwiseIcon, DownloadSimpleIcon } from '@phosphor-icons/react'
import { useQuery } from '@tanstack/react-query'
import SimpleBar from 'simplebar-react'
import 'simplebar-react/dist/simplebar.min.css'
import { toast } from 'sonner'
import { exportUserLinks } from '../api/export-user-links'
import type { Link } from '../api/schemas/link'
import { listUserUrls } from '../api/update-links-list'
import { getUserId } from '../helpers/get-user-id'
import { Button } from './Button'
import { EmptyLinkItems } from './EmptyLinkItems'
import { LinkItem } from './LinkItem'
import { LoadingLinkItems } from './LoadingLinkItems'

type LinkItemsListProps = {
	links: Link[] | []
	isLoading: boolean
}

export function LinkItemsList({ links, isLoading }: LinkItemsListProps) {
	const userId = getUserId()

	const { refetch: refetchLinksList, isFetching: isLinksListFetching } = useQuery({
		queryFn: () => listUserUrls({ userId }),
		queryKey: ['links', userId],
		enabled: false,
		refetchOnWindowFocus: false,
		refetchInterval: false,
		refetchOnMount: false,
		refetchOnReconnect: false,
		refetchIntervalInBackground: false
	})

	const { refetch: refetchExportUserLinks, isFetching: isExportUserLinksFetching } = useQuery({
		queryFn: () => exportUserLinks({ userId }),
		queryKey: ['csv', userId],
		enabled: false,
		refetchOnWindowFocus: false,
		refetchInterval: false,
		refetchOnMount: false,
		refetchOnReconnect: false,
		refetchIntervalInBackground: false,
		retry: 1
	})

	const handleRefresh = async () => {
		if (isLinksListFetching) return

		const result = await refetchLinksList()

		if (result.isSuccess) {
			toast.success('Lista atualizada')
		}
	}

	const downloadFile = (url: string | undefined) => {
		if (!url) {
			toast.error('Falha ao gerar o relatório. Tente novamente mais tarde.')
			return
		}

		const link = document.createElement('a')
		link.href = url
		link.download = url?.split('/').pop() || 'relatorio.csv'
		document.body.appendChild(link)
		link.click()
		document.body.removeChild(link)
	}

	const handleExportUserLinks = async () => {
		if (isExportUserLinksFetching) return

		toast.info('Gerando relatório...')

		const result = await refetchExportUserLinks()

		if (result.isSuccess) {
			downloadFile(result.data?.url)

			toast('Iniciando download do relatório. Caso não aconteça, clique no botão ao lado.', {
				action: {
					label: 'Baixar',
					onClick: () => downloadFile(result.data?.url)
				},
				duration: 8000
			})
		}

		if (result.isError) {
			toast.error('Falha ao processar sua solicitação. Tente novamente mais tarde.')
		}
	}

	return (
		<section className="content-container p-6 md:p-8 md:col-span-6 flex flex-col gap-4 md:gap-5">
			<header className="flex items-center justify-between gap-2">
				<h2 className="title-lg">Meus links</h2>
				<div className="flex items-center gap-1">
					<Button
						type="button"
						title="Atualizar lista"
						disabled={isLinksListFetching || isExportUserLinksFetching}
						className="disabled:[&>svg]:animate-spin"
						onClick={handleRefresh}
					>
						<ArrowsClockwiseIcon size={16} className="text-grayscale-600" />
					</Button>
					<Button
						type="button"
						disabled={isLinksListFetching || isExportUserLinksFetching}
						onClick={handleExportUserLinks}
					>
						<DownloadSimpleIcon size={16} className="text-grayscale-600" />
						Baixar CSV
					</Button>
				</div>
			</header>
			<div>
				{isLoading ? (
					<LoadingLinkItems />
				) : links.length === 0 ? (
					<EmptyLinkItems />
				) : (
					<SimpleBar className="px-0.5 md:max-h-[min(35rem,55dvh)]">
						{links.map(link => (
							<LinkItem
								key={link.linkId}
								linkId={link.linkId}
								originalUrl={link.originalUrl}
								shortSlug={link.shortSlug}
								accessCount={link.accessCount}
							/>
						))}
					</SimpleBar>
				)}
			</div>
		</section>
	)
}
