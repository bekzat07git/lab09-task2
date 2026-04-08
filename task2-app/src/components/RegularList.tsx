import { useMemo } from 'react'
import type { Item } from '../utils/generateItems'
import { generateItems } from '../utils/generateItems'

interface RegularListProps {
  itemCount: number
  filter: string
}

export function RegularList({ itemCount, filter }: RegularListProps) {
  console.log('RegularList render')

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
        Showing {filteredItems.length} of {items.length} items (regular)
      </div>
      <div className="regular-list">
        {filteredItems.map((item: Item) => (
          <div key={item.id} className="list-item">
            <h4>{item.title}</h4>
            <p>{item.description}</p>
            <span className="category">{item.category}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

