import { WarningIcon } from '@phosphor-icons/react'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
	label?: string
	error?: string
}

export function Input({ label, error, ...props }: InputProps) {
	return (
		<label className="flex flex-col gap-2 group">
			<span
				data-error={!!error}
				className="text-[10px] uppercase text-grayscale-500 transition-all font-bold group-focus-within:not-[&[data-error=true]]:text-blue-base data-[error=true]:text-danger"
			>
				{label}
			</span>
			<input
				{...props}
				data-error={!!error}
				className="w-full px-4 py-3.5 rounded-lg text-sm text-grayscale-600 leading-[18px] outline-2 outline-grayscale-300 transition-colors placeholder:text-grayscale-400 focus-visible:not-[&[data-error=true]]:outline-blue-base data-[error=true]:outline-danger data-[error=true]:focus-visible:outline-danger"
			/>
			{error && (
				<span className="text-xs text-grayscale-500 flex items-center gap-2">
					<WarningIcon size={16} className="text-danger" />
					{error}
				</span>
			)}
		</label>
	)
}
