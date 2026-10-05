import { Sidebar } from '@/frame/Sidebar'
import { Content } from '@/frame/Content'

function App() {
	return (
		<div className='h-100% overflow-auto flex'>
			<Sidebar />
			<Content className='flex-1' />
		</div>
	)
}

export default App
