import { createBrowserRouter } from 'react-router'
import { ContentNotFound } from './pages/ContentNotFound'
import { Dashboard } from './pages/Dashboard'
import { AppLayout } from './pages/layouts/AppLayout'
import { Resolver } from './pages/Resolver'

export const router = createBrowserRouter([
	{
		path: '/',
		element: <AppLayout />,
		errorElement: <ContentNotFound />,
		children: [
			{
				path: '/',
				element: <Dashboard />
			},
			{
				path: ':shortSlug',
				element: <Resolver />
			},
			{
				path: '*',
				element: <ContentNotFound />
			}
		]
	}
])
