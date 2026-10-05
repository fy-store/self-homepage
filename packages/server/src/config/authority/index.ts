import type { AuthorityConfigItem, AuthorityTree } from './types'
import { readonly } from 'uxiu'
import { authorityTreeToConfigList, checkAuthorityTreeRepeat } from './utils'
export * from './utils'
export * from './schema'
export type * from './types'

/** 权限树 */
export const authorityTree = readonly<AuthorityTree>([
	{
		id: 'v1:books',
		name: '书库',
		children: [
			{
				id: 'books',
				name: '书库',
				methods: null,
				path: null
			}
		]
	},
	{
		id: 'v1:admin',
		name: '管理员',
		children: [
			{
				id: 'admin',
				name: '管理员管理菜单',
				methods: null,
				path: null
			},
			{
				id: 'v1:admin:create',
				name: '添加管理员',
				methods: 'POST',
				path: 'v1/createAdmin'
			},
			{
				id: 'v1:admin:delete',
				name: '删除管理员',
				methods: 'POST',
				path: 'v1/deleteAdmin'
			},
			{
				id: 'v1:admin:update',
				name: '修改管理员',
				methods: 'POST',
				path: 'v1/updateAdmin'
			},
			{
				id: 'v1:admin:getList',
				name: '获取管理员列表',
				methods: 'GET',
				path: 'v1/getAdminList'
			}
		]
	},
	{
		id: 'v1:aliOSS',
		name: '阿里云 OSS 上传',
		children: [
			{
				id: 'v1:aliOSS:createSimpleSignature',
				name: '生成普通上传签名',
				methods: 'POST',
				path: 'v1/aliOSS/simple/sign'
			},
			{
				id: 'v1:aliOSS:prepareMultipart',
				name: '创建或恢复分片上传',
				methods: 'POST',
				path: 'v1/aliOSS/multipart/prepare'
			},
			{
				id: 'v1:aliOSS:listMultipartParts',
				name: '获取已上传分片',
				methods: 'POST',
				path: 'v1/aliOSS/multipart/listParts'
			},
			{
				id: 'v1:aliOSS:signMultipartParts',
				name: '生成分片上传签名',
				methods: 'POST',
				path: 'v1/aliOSS/multipart/signParts'
			},
			{
				id: 'v1:aliOSS:completeMultipart',
				name: '完成分片上传',
				methods: 'POST',
				path: 'v1/aliOSS/multipart/complete'
			},
			{
				id: 'v1:aliOSS:abortMultipart',
				name: '取消分片上传',
				methods: 'POST',
				path: 'v1/aliOSS/multipart/abort'
			},
			{
				id: 'v1:aliOSS:signFragmentUpload',
				name: '生成片段上传签名',
				methods: 'POST',
				path: 'v1/aliOSS/fragment/sign'
			}
		]
	},
	{
		id: 'v1:fileInfo',
		name: '文件管理',
		children: [
			{
				id: 'v1:fileInfo:createFile',
				name: '上传完成后创建文件信息',
				methods: 'POST',
				path: 'v1/fileInfo/createFile'
			},
			{
				id: 'v1:fileInfo:getAccessUrl',
				name: '获取文件访问链接',
				methods: 'GET',
				path: 'v1/fileInfo/getAccessUrl'
			},
			{
				id: 'v1:fileInfo:update',
				name: '修改文件信息',
				methods: 'POST',
				path: 'v1/fileInfo/update'
			},
			{
				id: 'v1:fileInfo:updateSort',
				name: '修改排序号',
				methods: 'POST',
				path: 'v1/fileInfo/updateSort'
			}
		]
	},
	{
		id: 'v1:authority',
		name: '权限',
		children: [
			{
				id: 'v1:authority:getList',
				name: '获取权限选择器',
				methods: 'GET',
				path: 'v1/getAuthoritySelect'
			}
		]
	},
	{
		id: 'v1:classify',
		name: '分类管理',
		children: [
			{
				id: 'classify',
				name: '分类管理菜单',
				methods: null,
				path: null
			},
			{
				id: 'v1:classify:getList',
				name: '获取分类列表',
				methods: 'GET',
				path: 'v1/classify/list'
			},
			{
				id: 'v1:classify:getInfo',
				name: '获取分类详情',
				methods: 'GET',
				path: 'v1/classify/info'
			},
			{
				id: 'v1:classify:create',
				name: '创建分类',
				methods: 'POST',
				path: 'v1/classify/create'
			},
			{
				id: 'v1:classify:update',
				name: '修改分类',
				methods: 'POST',
				path: 'v1/classify/update'
			},
			{
				id: 'v1:classify:delete',
				name: '删除分类',
				methods: 'POST',
				path: 'v1/classify/delete'
			}
		]
	},
	{
		id: 'v1:apiClient',
		name: 'API 客户端',
		children: [
			{
				id: 'apiClient',
				name: 'API 客户端管理菜单',
				methods: null,
				path: null
			},
			{
				id: 'v1:apiClient:create',
				name: '创建 API 客户端',
				methods: 'POST',
				path: 'v1/apiClient/createApiClient'
			},
			{
				id: 'v1:apiClient:getList',
				name: '获取 API 客户端列表',
				methods: 'GET',
				path: 'v1/apiClient/getApiClientList'
			},
			{
				id: 'v1:apiClient:update',
				name: '修改 API 客户端',
				methods: 'POST',
				path: 'v1/apiClient/updateApiClient'
			},
			{
				id: 'v1:apiClient:resetKey',
				name: '重置 API 客户端密钥',
				methods: 'POST',
				path: 'v1/apiClient/resetApiClientKey'
			},
			{
				id: 'v1:apiClient:delete',
				name: '删除 API 客户端',
				methods: 'POST',
				path: 'v1/apiClient/deleteApiClient'
			}
		]
	}
])
/** 验证是否存在重复的 id 或 path */
checkAuthorityTreeRepeat(authorityTree)

/** 白名单路由 */
export const whiteRoutes: Omit<AuthorityConfigItem, 'meta'>[] = readonly([
	{
		methods: 'POST',
		path: 'v1/login/admin'
	},
	{
		methods: 'GET',
		path: 'v1/debug/getToken'
	}
])

/** 登录后不限权限的路由 */
export const allowRoutes: Omit<AuthorityConfigItem, 'meta'>[] = readonly([
	{
		methods: 'GET',
		path: 'v1/getMyInfo'
	}
])

/** 权限配置列表 */
export const authorityConfigList = readonly(authorityTreeToConfigList(authorityTree))
