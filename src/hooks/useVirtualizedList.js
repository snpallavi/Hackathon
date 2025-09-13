import { useMemo } from 'react'

export default function useVirtualizedList(items = [], { itemHeight = 56, viewportHeight = 600 } = {}) {
  const totalHeight = items.length * itemHeight
  const visibleCount = Math.ceil(viewportHeight / itemHeight) + 2
  return useMemo(() => ({ totalHeight, visibleCount, itemHeight }), [items.length, itemHeight, viewportHeight])
}

