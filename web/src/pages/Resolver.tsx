import { useQuery } from '@tanstack/react-query'
import { useParams } from 'react-router'
import { redirectUrl } from '../api/redirect-url'
import { NotFoundBox } from '../components/NotFoundBox'
import { RedirectBox } from '../components/RedirectBox'

export function Resolver() {
	const { shortSlug } = useParams()

	const { data, isSuccess, isError, isFetching } = useQuery({
		queryKey: ['resolver', shortSlug],
		queryFn: async () => {
			if (!shortSlug) return null

			return await redirectUrl({ shortSlug })
		},
		retry: false,
		enabled: !!shortSlug,
		refetchIntervalInBackground: false,
		refetchOnWindowFocus: false,
		refetchOnReconnect: false,
		refetchInterval: false,
		refetchOnMount: false,
		staleTime: Infinity
	})

	return (
		<main className="w-[92.5%] max-w-[980px] h-dvh mx-auto py-8 md:py-20 grid place-items-center">
			{isFetching && (
				<p className="text-sm animate-fade-in text-grayscale-400">Buscando conteúdo...</p>
			)}
			{isSuccess && data?.originalUrl && <RedirectBox originalUrl={data.originalUrl} />}
			{isError && <NotFoundBox />}
		</main>
	)
}
