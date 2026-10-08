import type { ThemeConfig } from 'antd'

// 与 src/index.css 中 :root 的主题变量保持一致，供 antd 组件消费
export const theme: ThemeConfig = {
	token: {
		// 品牌色
		colorPrimary: '#2583eb',
		colorPrimaryHover: '#1d4edb',
		colorPrimaryActive: '#1d4edb',
		colorPrimaryBg: '#eff6ff',
		colorLink: '#2583eb',
		// 文本
		colorText: '#111827',
		colorTextHeading: '#111827',
		colorTextSecondary: '#6b7280',
		// 背景与边框
		colorBgLayout: '#f8fafc',
		colorBorder: '#e5e7eb',
		// 语义色
		colorSuccess: '#16a34a',
		colorWarning: '#f59e0b',
		colorError: '#f44336',
		colorInfo: '#2583eb'
	}
}

export function generateStyleVarThemeConfig() {
	const styleVarThemeConfig = {}
	for (const key in theme.token) {
		if (!Object.hasOwn(theme.token, key)) continue
		styleVarThemeConfig[`--${key}`] = theme.token[key]
		styleVarThemeConfig[`--${key.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`] = theme.token[key]
	}
	return styleVarThemeConfig
}

const KEY = '__theme_sheet__'
const sheet = new CSSStyleSheet()
export function mountCSSVar() {
	// 移除旧的
	document.adoptedStyleSheets = document.adoptedStyleSheets.filter((s) => !s[KEY])
	// 再挂新的
	sheet[KEY] = true
	const css = Object.entries(generateStyleVarThemeConfig())
		.map(([k, v]) => {
			return `${k}: ${v};`
		})
		.join('\n')
	sheet.replaceSync(`:root {\n${css}\n}`)
	document.adoptedStyleSheets = [...document.adoptedStyleSheets, sheet]
}
mountCSSVar()
