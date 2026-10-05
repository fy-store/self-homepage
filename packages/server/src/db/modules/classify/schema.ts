import { z } from 'zod'
import { columnsToMap, tableMap } from '@server/config/db'
import { MySQLUtil } from '@server/db/utils'

export const columnsMap = columnsToMap(tableMap.classify.columns)

const idSchema = z.int().min(1).max(MySQLUtil.utf8mb4_safeValue.int.max)
const nameSchema = z.string().trim().min(1).max(columnsMap.name.length)

/** 创建分类的参数校验 */
export const createClassifyParamsSchema = z.object({
	name: nameSchema
})

/** 删除分类的参数校验 */
export const deleteClassifyParamsSchema = z.object({
	id: idSchema
})

/** 更新分类的参数校验 */
export const updateClassifyParamsSchema = z.object({
	id: idSchema,
	name: nameSchema.optional()
})

/** 获取分类的参数校验 */
export const getClassifyParamsSchema = z.object({
	id: idSchema
})

/** 获取分类列表的参数校验 */
export const getClassifyListParamsSchema = z.object({
	page: z.int().min(0).max(Number.MAX_SAFE_INTEGER).optional(),
	size: z.int().min(0).max(1000).optional(),
	name: z.string().optional()
})

/** 获取分类数量的参数校验 */
export const getClassifyCountParamsSchema = z.object({
	name: z.string().optional()
})
