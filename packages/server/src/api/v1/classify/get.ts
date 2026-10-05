import { Router } from '@koa/router'
import { DbClassify } from '@server/db'
import { defineCheckError } from '@server/utils'

export const getRouter = new Router()
// getRouter.get('/list', async (ctx) => {
// 	const q = getClassifyListParamsSchema.safeParse(ctx.query)
// 	if (!q.success) {
// 		ctx.body = defineCheckError(q.error)
// 		return
// 	}
// 	ctx.body = {
// 		code: 0,
// 		msg: '获取公共配置成功',
// 		data: {}
// 	}
// })
