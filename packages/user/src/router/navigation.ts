import type { NavigateFunction } from 'react-router-dom'

let routerNavigate: NavigateFunction | null = null

/** 注册 react-router 的 navigate, 供组件外部(如 axios 拦截器)使用 */
export function setRouterNavigate(fn: NavigateFunction) {
	routerNavigate = fn
}

/** 在组件外部进行路由跳转 */
export function navigateTo(to: string) {
	if (routerNavigate) {
		routerNavigate(to)
	} else {
		window.location.href = to
	}
}
