import { useQuery } from '@tanstack/react-query'
import { listUserUrls } from '../api/update-links-list'
import Logo from '../assets/logo.svg'
import { CreateLinkForm } from '../components/CreateLinkForm'
import { LinkItemsList } from '../components/LinkItemsList'
import { getUserId } from '../helpers/get-user-id'

export function Dashboard() {
	const userId = getUserId()

	const { data, isLoading } = useQuery({
		queryFn: () => listUserUrls({ userId }),
		queryKey: ['links', userId],
		enabled: !!userId
	})

	return (
		<div className="w-[92.5%] max-w-[980px] mx-auto py-8 md:py-20">
			<header className="col-span-full mb-8">
				<img
					src={Logo}
					alt="Brev.ly"
					width={162}
					height={44}
					className="mx-auto md:mx-0 w-auto h-6"
				/>
			</header>

			<main className="grid grid-cols-1 md:grid-cols-10 gap-x-5 gap-y-3 items-start">
				<CreateLinkForm />
				<LinkItemsList links={data || []} isLoading={isLoading} />
			</main>
		</div>
	)
}
