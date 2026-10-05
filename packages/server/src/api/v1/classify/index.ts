import { Router } from '@koa/router'
import { getRouter } from './get'

export type * from './types'
export const classifyRouter = new Router({ prefix: '/classify' })
classifyRouter.use(getRouter.routes())
