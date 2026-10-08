import 'virtual:uno.css'
import './index.scss'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.tsx'
import { init } from './init'
import { bus } from './bus'

Promise.resolve(init()).then(() => {
	if (bus.has('inited')) {
		bus.emitWait('inited')
	}
	createRoot(document.getElementById('root')!).render(
		<StrictMode>
			<App />
		</StrictMode>
	)
})
