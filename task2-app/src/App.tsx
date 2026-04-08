import { useLayoutEffect, useRef, useState } from 'react'
import { RegularList } from './components/RegularList'
import { VirtualList } from './components/VirtualList'

export default function App() {
  const [filter, setFilter] = useState('')
  const [domCounts, setDomCounts] = useState({ regular: 0, virtual: 0 })

  const itemCount = 10000
  const filterLower = filter.trim().toLowerCase()

  const regularWrapRef = useRef<HTMLDivElement | null>(null)
  const virtualWrapRef = useRef<HTMLDivElement | null>(null)

  useLayoutEffect(() => {
    // `react-window` может отрендерить строки асинхронно, поэтому измеряем на следующем кадре.
    const id = window.requestAnimationFrame(() => {
      const regular =
        regularWrapRef.current?.querySelectorAll('.list-item').length ?? 0
      const virtual =
        virtualWrapRef.current?.querySelectorAll('.list-item').length ?? 0

      setDomCounts({ regular, virtual })
    })

    return () => window.cancelAnimationFrame(id)
  }, [filterLower])

  return (
    <div className="lab9">
      <h1>Lab 9.2: Virtualization for Large Lists</h1>
      <p className="muted">
        Large datasets require virtualization. Compare DOM nodes and render
        behavior between regular and virtualized lists.
      </p>

      <div className="controls">
        <label>
          Filter (title/category):
          <input
            className="input"
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            placeholder="type to filter..."
          />
        </label>
        <p className="muted">
          Items: {itemCount} {filterLower ? `(filter: "${filterLower}")` : ''}
        </p>
      </div>

      <div className="controls">
        <p className="muted">
          DOM nodes rendered:
          {' '}
          RegularList: <b>{domCounts.regular}</b>
          {' '}
          VirtualList: <b>{domCounts.virtual}</b>
        </p>
      </div>

      <div className="grid">
        <div className="col">
          <h2>RegularList (no virtualization)</h2>
          <div ref={regularWrapRef}>
            <RegularList itemCount={itemCount} filter={filterLower} />
          </div>
        </div>
        <div className="col">
          <h2>VirtualList (react-window)</h2>
          <div ref={virtualWrapRef}>
            <VirtualList itemCount={itemCount} filter={filterLower} />
          </div>
        </div>
      </div>
    </div>
  )
}

