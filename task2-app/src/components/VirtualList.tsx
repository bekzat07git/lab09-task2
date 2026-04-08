import { type CSSProperties, useMemo, type ReactElement } from 'react'
import { List, type RowComponentProps } from 'react-window'
import type { Item } from '../utils/generateItems'
import { generateItems } from '../utils/generateItems'

interface VirtualListProps {
  itemCount: number
  filter: string
  height?: number
  itemSize?: number
}

type RowProps = { items: Item[] }

function Row({
  index,
  style,
  items,
}: RowComponentProps<RowProps>): ReactElement | null {
  const item = items[index]
  return (
    <div style={style as CSSProperties} className="list-item">
      <h4>{item.title}</h4>
      <p>{item.description}</p>
      <span className="category">{item.category}</span>
    </div>
  )
}

export function VirtualList({
  itemCount,
  filter,
  height = 500,
  itemSize = 80,
}: VirtualListProps) {
  console.log('VirtualList render')

  const items = useMemo(() => generateItems(itemCount), [itemCount])

  const filteredItems = useMemo(() => {
    if (!filter) return items
    return items.filter(
      (item) =>
        item.title.toLowerCase().includes(filter) ||
        item.category.toLowerCase().includes(filter),
    )
  }, [items, filter])

  return (
    <div className="list-container">
      <div className="list-info">
        Showing {filteredItems.length} of {items.length} items (virtualized)
      </div>
      <List
        style={{ height, width: '100%' }}
        rowCount={filteredItems.length}
        rowHeight={itemSize}
        rowComponent={Row}
        rowProps={{ items: filteredItems }}
      />
    </div>
  )
}

