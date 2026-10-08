
export const appConfig = {
    title: 'feiyu',
    description: '记录常用的工具、网站等。'
}

/** 项目运行相关配置 */
export const project = {
    /** 接口基础地址, 由环境变量 VITE_API_URL 注入 */
    apiURL: import.meta.env.VITE_API_URL
}

/** localStorage 持久化存储的 key */
export const persistenceKeys = {
    /** 登录凭证 */
    token: 'token'
}