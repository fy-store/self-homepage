import type { InterfaceToType } from 'event-imt'
import { Bus } from 'event-imt'
import type { BusEvents } from './types'

export const bus = new Bus<InterfaceToType<BusEvents>>()
