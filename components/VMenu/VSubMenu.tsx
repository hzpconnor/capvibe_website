import type { NavigationItem } from './type'

export const VSubMenu = defineComponent({
  name: 'VSubMenu',
  props: {
    items: {
      type: Array as PropType<NavigationItem[]>,
      required: true,
    },
    openKeys: {
      type: Array as PropType<string[]>,
      required: true,
    },
    selectedKeys: {
      type: Array as PropType<string[]>,
      required: true,
    },
    level: {
      type: Number,
      default: 1,
    },
  },
  emits: {
    opened: (key: NavigationItem) => true,
    selected: (key: string) => true,
    click: (item: NavigationItem) => true,
  },
  setup(props, { emit }) {
    const menuItemVnodes = () => props.items.map((item) => {
      // [a, a-b, a-b-c, 'a-b-c-d', 'a-b-c-d-e']
      const isOpen = !!props.openKeys.find(key => key.includes(item.keyPath))
      const isSelected = props.selectedKeys.includes(item.key)

      console.log(item.keyPath, isOpen)

      const handleClick = () => {
        if (item.children) {
          emit('opened', item)
          return
        }

        emit('click', item)
        emit('selected', item.key)
      }

      return (
        <li
          key={item.key}
          data-key={item.key}
          class="v-sub-menu__li"
        >
          <div
            class={
              {
                'v-sub-menu__li--opened': isOpen,
              }
            }
          >
            <div
              class={
                {
                  'v-sub-menu__item': !item.children,
                  'v-sub-menu__menu-item': !!item.children,
                  'v-sub-menu__item--selected': isSelected,
                }
              }
              style={{
                paddingLeft: `${props.level * 16}px`,
              }}
              onClick={handleClick}
            >
              {item.icon}
              <span class="v-sub-menu__label">{item.label}</span>

              {item.children && <i class="v-sub-menu__arrow fa-solid fa-chevron-down" />}
            </div>

            {item.children && (
              <div class="v-sub-menu__item-sub">
                {item.children && (
                  <VSubMenu
                    items={item.children}
                    openKeys={props.openKeys}
                    selectedKeys={props.selectedKeys}
                    level={props.level + 1}
                    onClick={item => emit('click', item)}
                    onOpened={key => emit('opened', key)}
                    onSelected={key => emit('selected', key)}
                  />
                )}
              </div>
            )}
          </div>
        </li>
      )
    })

    return () => (
      <ul data-level={props.level}>
        {menuItemVnodes()}
      </ul>
    )
  },
})
