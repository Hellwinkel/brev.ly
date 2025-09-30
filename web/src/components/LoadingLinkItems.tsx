import { SpinnerIcon } from '@phosphor-icons/react'

export function LoadingLinkItems() {
	return (
		<div className="flex flex-col items-center gap-3 pt-8 pb-6 border-t border-grayscale-200">
			<SpinnerIcon size={32} className="text-grayscale-400 animate-spin" />
			<p className="text-center text-grayscale-500 text-[10px] uppercase">Carregando links...</p>
		</div>
	)
}
