import { z } from 'zod'
import { isEffectiveStrNumber } from 'uxiu'

/** 分类名称长度上限, 与数据库 varchar(50) 对齐 */
const NAME_MAX_LENGTH = 50

const nameSchema = z
	.string('分类名称类型有误')
	.trim()
	.min(1, '分类名称不能为空')
	.max(NAME_MAX_LENGTH, `分类名称长度不能超过 ${NAME_MAX_LENGTH}`)

/** 创建分类参数校验 */
export const createClassifyParamsSchema = z.object({
	name: nameSchema
})

/** 更新分类参数校验 */
export const updateClassifyParamsSchema = z.object({
	id: z.int('ID 必须是整数').min(1, 'ID 必须大于 0'),
	name: nameSchema.optional()
})

/** 删除分类参数校验 */
export const deleteClassifyParamsSchema = z.object({
	id: z.int('ID 必须是整数').min(1, 'ID 必须大于 0')
})

/** 获取分类详情参数校验 */
export const getClassifyInfoParamsSchema = z.object({
	id: z.preprocess(
		(v, ctx) => {
			if (!isEffectiveStrNumber(v as string)) {
				ctx.addIssue({
					code: 'invalid_type',
					expected: 'int',
					message: 'ID 类型有误'
				})
			}
			return Number(v)
		},
		z.int('ID 必须是整数').min(1, 'ID 必须大于 0')
	)
})

/** 获取分类列表参数校验 */
export const getClassifyListParamsSchema = z.object({
	page: z
		.preprocess(
			(v, ctx) => {
				if (!isEffectiveStrNumber(v as string)) {
					ctx.addIssue({
						code: 'invalid_type',
						expected: 'int',
						message: '页码类型有误'
					})
				}
				return Number(v)
			},
			z.int('页码必须是整数').min(0, '页码必须大于等于 0')
		)
		.optional(),
	size: z
		.preprocess(
			(v, ctx) => {
				if (!isEffectiveStrNumber(v as string)) {
					ctx.addIssue({
						code: 'invalid_type',
						expected: 'int',
						message: '每页数量类型有误'
					})
				}
				return Number(v)
			},
			z.int('每页数量必须是整数').min(0, '每页数量必须大于等于 0')
		)
		.optional(),
	name: z.string('分类名称类型有误').trim().optional()
})
