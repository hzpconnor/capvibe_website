import { delay as _delay } from 'lodash-es'

export const delay = (ms: number) => new Promise(resolve => _delay(resolve, ms))

export const formatDateByLocale = (locale: string, d: string | number | Date) => {
  return new Date(d).toLocaleDateString(locale, {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}
