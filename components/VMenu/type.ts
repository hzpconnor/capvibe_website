export interface NavigationItem {
  key: string
  label: string
  icon: VNode
  children?: NavigationItem[]
  page: boolean
  parent: NavigationItem | null
  keyPath: string
}
