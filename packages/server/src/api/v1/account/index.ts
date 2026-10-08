import { Router } from '@koa/router'
import { loginRouter } from './login'
import { getMyInfoRouter } from './getMyInfo'
import { getRouter } from './get'

export type * from './types'
export const accountRouter = new Router()
accountRouter.use(loginRouter.routes(), getMyInfoRouter.routes(), getRouter.routes())
