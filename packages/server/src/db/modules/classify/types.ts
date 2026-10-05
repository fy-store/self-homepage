import type { z } from 'zod'
import {
	createClassifyParamsSchema,
	deleteClassifyParamsSchema,
	getClassifyCountParamsSchema,
	getClassifyListParamsSchema,
	getClassifyParamsSchema,
	updateClassifyParamsSchema
} from './schema'

export interface Classify {
	id: number
	name: string
	createTime: string
}

/** 创建分类参数类型 */
export type CreateClassifyParams = z.infer<typeof createClassifyParamsSchema>
/** 删除分类参数类型 */
export type DeleteClassifyParams = z.infer<typeof deleteClassifyParamsSchema>
/** 更新分类参数类型 */
export type UpdateClassifyParams = z.infer<typeof updateClassifyParamsSchema>
/** 获取管理员参数类型 */
export type GetClassifyParams = z.infer<typeof getClassifyParamsSchema>
/** 根据分类 ID 获取分类参数类型 */
export type GetClassifyByIDParams = z.infer<typeof getClassifyParamsSchema>
/** 获取分类列表参数类型 */
export type GetClassifyListParams = z.infer<typeof getClassifyListParamsSchema>
/** 获取分类数量参数类型 */
export type GetClassifyCountParams = z.infer<typeof getClassifyCountParamsSchema>
