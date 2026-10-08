import { useEffect } from 'react'
import { useRoutes, useNavigate } from 'react-router-dom'
import { setRouterNavigate } from './navigation'
import { Home } from '@/views/Home'
import { Collect } from '@/views/Collect'
import { Recently } from '@/views/Recently'

const routes = [
	{
		path: '/',
		element: <Home />
	},
	{
		path: '/collect',
		element: <Collect />
	},
	{
		path: '/recently',
		element: <Recently />
	},
	{ path: '*', element: <div>404 页面未找到</div> }
]

export function RouterConfig() {
	const navigate = useNavigate()
	useEffect(() => {
		setRouterNavigate(navigate)
	}, [navigate])
	return useRoutes(routes)
}
