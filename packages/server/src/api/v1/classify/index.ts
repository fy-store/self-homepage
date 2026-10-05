import { Router } from '@koa/router'
import { getRouter } from './get'
import { postRouter } from './post'

export type * from './types'

export const classifyRouter = new Router({ prefix: '/classify' })
classifyRouter.use(getRouter.routes(), postRouter.routes())
