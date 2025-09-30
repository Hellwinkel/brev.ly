import { LinkIcon } from '@phosphor-icons/react'

export function EmptyLinkItems() {
	return (
		<div className="flex flex-col items-center gap-3 pt-8 pb-6 border-t border-grayscale-200">
			<LinkIcon size={32} className="text-grayscale-400" />
			<p className="text-center text-grayscale-500 text-[10px] uppercase">
				Ainda não existem links cadastrados
			</p>
		</div>
	)
}
