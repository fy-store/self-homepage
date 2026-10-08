import { ConfigProvider } from 'antd'
import { theme } from './config'
import zhCN from 'antd/locale/zh_CN'
// for date-picker i18n
import 'dayjs/locale/zh-cn'
import { RouterConfig } from '@/router'
import { BrowserRouter } from 'react-router-dom'
import { Sidebar } from '@/frame/Sidebar'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()
function App() {
	return (
		<QueryClientProvider client={queryClient}>
			<ConfigProvider theme={theme} locale={zhCN}>
				<BrowserRouter>
					<div className='flex'>
						<Sidebar></Sidebar>
						<RouterConfig />
					</div>
				</BrowserRouter>
			</ConfigProvider>
		</QueryClientProvider>
	)
}

export default App
