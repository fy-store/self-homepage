// import { account } from '@/api'
import { queryOptions, useQuery, useQueryClient } from '@tanstack/react-query'

export const currentUserInfoQueryOptions = queryOptions({
	queryKey: ['currentUserInfo'],
	// queryFn: () => account.getMyInfo(),
	queryFn: () => Promise.resolve({}),
	staleTime: Infinity
})

/** 获取当前用户信息, 全局共享同一份缓存与请求 */
export function useCurrentUserInfo() {
	return useQuery(currentUserInfoQueryOptions)
}

/** 刷新当前用户信息 */
export function useRefreshCurrentUserInfo() {
	const queryClient = useQueryClient()
	return () => queryClient.invalidateQueries({ queryKey: currentUserInfoQueryOptions.queryKey })
}
