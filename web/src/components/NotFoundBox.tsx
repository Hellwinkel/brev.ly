import NotFoundImage from '../assets/404.svg'

export function NotFoundBox() {
	return (
		<div className="content-container w-full max-w-[580px] px-5 py-12 md:px-12 md:py-16 flex flex-col gap-6 items-center text-center animate-fade-in">
			<img
				src={NotFoundImage}
				alt=""
				width={128}
				height={56}
				className="w-auto h-[72px] md:h-[85px]"
			/>
			<h2 className="title-xl">Link não encontrado</h2>
			<p className="text-sm text-grayscale-500 font-semibold leading-[1.125rem]">
				O link que você está tentando acessar não existe, foi removido ou é uma URL inválida. Saiba
				mais em{' '}
				<a
					href="http://localhost:5173"
					className="text-blue-base hover:text-blue-dark underline transition-colors"
				>
					brev.ly
				</a>
				.
			</p>
		</div>
	)
}
