import { DeleteButton } from './DeleteButton'
import type { Task } from '@/utils/types'

type Props = Task & {
  onDelete: (id: Task['id']) => void
  onToggle: (id: Task['id']) => void
}

export const Item = (props: Props) => {
  const truncated = props.header.slice(0, 32)
  return (
    <li className="item-wrapper">
      <input
        type="checkbox"
        id={props.id}
        defaultChecked={props.done}
        onChange={() => props.onToggle(props.id)}
      />
      <label htmlFor={props.id} onClick={() => props.onToggle(props.id)}>
        {props.done ? <s>{truncated}</s> : truncated}
      </label>
      <DeleteButton disabled={!props.done} onClick={() => props.onDelete(props.id)} />
    </li>
  )
}

