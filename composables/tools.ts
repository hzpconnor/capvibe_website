export const getScrollElement = (el: HTMLElement) => {
  const scrollAttr = ['scroll', 'auto']
  let parent = el.parentElement

  while (parent) {
    const style = getComputedStyle(parent)
    if (scrollAttr.includes(style.overflowY) || scrollAttr.includes(style.overflowX)) {
      return parent
    }
    parent = parent.parentElement
  }
  return null
}

export const getOffsetTop = (el: HTMLElement) => {
  let offsetTop = el.offsetTop
  let parent = el.offsetParent

  while (parent !== document.body && parent !== null) {
    offsetTop += (parent as HTMLElement).offsetTop
    parent = (parent as HTMLElement).offsetParent
  }

  return offsetTop
}

export const formatRoutePath = (path: string) => {
  return path.replace(/\/en/, '')
}
