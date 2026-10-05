import type { z } from 'zod'
import {
	createClassifyParamsSchema,
	deleteClassifyParamsSchema,
	getClassifyInfoParamsSchema,
	getClassifyListParamsSchema,
	updateClassifyParamsSchema
} from './schema'

/** 分类(提供给前端) */
export interface Classify {
	id: number
	name: string
	createTime: string
}

/** 创建分类参数 */
export type CreateClassifyParams = z.infer<typeof createClassifyParamsSchema>

/** 更新分类参数 */
export type UpdateClassifyParams = z.infer<typeof updateClassifyParamsSchema>

/** 删除分类参数 */
export type DeleteClassifyParams = z.infer<typeof deleteClassifyParamsSchema>

/** 获取分类详情参数 */
export type GetClassifyInfoParams = z.infer<typeof getClassifyInfoParamsSchema>

/** 获取分类列表参数 */
export type GetClassifyListParams = z.infer<typeof getClassifyListParamsSchema>
