import { Router } from '@koa/router'
import { DbClassify } from '@server/db'
import { defineCheckError } from '@server/utils'
import { createClassifyParamsSchema, deleteClassifyParamsSchema, updateClassifyParamsSchema } from './schema'

export const postRouter = new Router()

postRouter.post('/create', async (ctx) => {
	const q = createClassifyParamsSchema.safeParse(ctx.request.body)
	if (!q.success) {
		ctx.body = defineCheckError(q.error)
		return
	}

	const classify = new DbClassify({ ctx })
	await classify.create(q.data)

	ctx.body = {
		code: 0,
		msg: '创建成功'
	}
})

postRouter.post('/update', async (ctx) => {
	const q = updateClassifyParamsSchema.safeParse(ctx.request.body)
	if (!q.success) {
		ctx.body = defineCheckError(q.error)
		return
	}

	const classify = new DbClassify({ ctx })
	const info = await classify.get(q.data.id)
	if (!info) {
		ctx.body = {
			code: 1,
			msg: '分类不存在'
		}
		return
	}

	await classify.update(q.data)

	ctx.body = {
		code: 0,
		msg: '更新成功'
	}
})

postRouter.post('/delete', async (ctx) => {
	const q = deleteClassifyParamsSchema.safeParse(ctx.request.body)
	if (!q.success) {
		ctx.body = defineCheckError(q.error)
		return
	}

	const classify = new DbClassify({ ctx })
	const info = await classify.get(q.data.id)
	if (!info) {
		ctx.body = {
			code: 1,
			msg: '分类不存在'
		}
		return
	}

	await classify.del(q.data.id)

	ctx.body = {
		code: 0,
		msg: '删除成功'
	}
})
