import { Outlet } from 'react-router'

export function AppLayout() {
	return (
		<div className="min-h-dvh bg-grayscale-200 antialiased">
			<h1 className="sr-only">Brev.ly</h1>
			<Outlet />
		</div>
	)
}
