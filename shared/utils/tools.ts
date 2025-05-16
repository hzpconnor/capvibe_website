import { delay as _delay } from 'lodash-es'

export const delay = (ms: number) => new Promise(resolve => _delay(resolve, ms))
