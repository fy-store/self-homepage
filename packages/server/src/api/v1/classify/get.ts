import { Router } from '@koa/router'
import { DbClassify } from '@server/db'
import { defineCheckError } from '@server/utils'
import { getClassifyInfoParamsSchema, getClassifyListParamsSchema } from './schema'

export const getRouter = new Router()

getRouter.get('/list', async (ctx) => {
	const q = getClassifyListParamsSchema.safeParse(ctx.query)
	if (!q.success) {
		ctx.body = defineCheckError(q.error)
		return
	}

	const classify = new DbClassify({ ctx })
	const list = await classify.getList(q.data)
	const { count } = await classify.getCount(q.data)

	ctx.body = {
		code: 0,
		msg: '获取分类列表成功',
		data: {
			count,
			list
		}
	}
})

getRouter.get('/info', async (ctx) => {
	const q = getClassifyInfoParamsSchema.safeParse(ctx.query)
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

	ctx.body = {
		code: 0,
		msg: '获取分类详情成功',
		data: info
	}
})
