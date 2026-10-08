import { bus } from '@/bus'

export async function init() {
	if (bus.has('beforeInit')) {
		bus.emitWait('beforeInit')
	}
}
