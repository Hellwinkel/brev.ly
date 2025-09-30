type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>

export function Button({ children, ...props }: ButtonProps) {
	return (
		<button
			{...props}
			className="flex gap-1.5 items-center p-2 text-xs font-semibold text-grayscale-500 bg-grayscale-200 rounded-sm outline-1 outline-transparent transition-opacity not-[:disabled]:cursor-pointer not-[:disabled]:hover:outline-blue-dark disabled:opacity-50"
		>
			{children}
		</button>
	)
}
