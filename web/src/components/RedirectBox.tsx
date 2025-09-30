import Icon from '../assets/icon.svg'
import { env } from '../env'
import { ContentNotFound } from '../pages/ContentNotFound'

type RedirectBoxProps = {
	originalUrl: string
}

export function RedirectBox({ originalUrl }: RedirectBoxProps) {
	if (!originalUrl) {
		return <ContentNotFound />
	}

	setTimeout(() => {
		window.location.href = originalUrl
	}, 4000)

	return (
		<div className="content-container w-full max-w-[580px] px-5 py-12 md:px-12 md:py-16 flex flex-col gap-6 items-center text-center animate-fade-in">
			<img src={Icon} alt="" width={48} height={49} className="w-auto h-12" />
			<h2 className="title-xl">Redirecionando...</h2>
			<div className="text-sm text-grayscale-500 font-semibold leading-[1.125rem] flex flex-col gap-1">
				<p>O link será aberto automaticamente em alguns instantes.</p>
				<p>
					Não foi redirecionado?{' '}
					<a
						href={env.VITE_FRONTEND_URL}
						className="text-blue-base hover:text-blue-dark underline transition-colors"
					>
						Acesse aqui
					</a>
				</p>
			</div>
		</div>
	)
}
