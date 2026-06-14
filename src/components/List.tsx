import { Item } from './Item'
import type { Task } from '@/utils/types'
type Props = {
  items: Task[]
  onDelete: (id: Task['id']) => void
  onToggle: (id: Task['id']) => void
}

export const List = ({ items, onDelete, onToggle }: Props) => {
  const undone = items.filter((i) => !i.done).slice(0, 10)
  const done = items.filter((i) => i.done)
  const visibleItems = [...undone, ...done]

  return (
    <ul className="task-list tasks">
      {visibleItems.map((item) => (
        <Item {...item} key={item.id} onDelete={onDelete} onToggle={onToggle} />
      ))}
    </ul>
  )
}
