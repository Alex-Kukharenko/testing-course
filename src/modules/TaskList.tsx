import { useDispatch, useSelector } from 'react-redux'
import { Empty } from '@components/Empty'
import { List } from '@/components/List'
import { FilterButton } from '@/components/FilterButton'
import {
  deleteTask,
  toggleTask,
  toggleFilter,
  filterSelector,
  filteredTasksSelector,
  completeCount,
} from '@/store/taskSlice'

export const TaskList = () => {
  const items = useSelector(filteredTasksSelector)
  const filter = useSelector(filterSelector)
  const dispatch = useDispatch()
  const hidden = useSelector(completeCount)
  return (
    <>
      <FilterButton active={filter} hiddenCount={hidden} onClick={() => dispatch(toggleFilter())} />
      {items.length > 0 ? (
        <List
          items={items}
          onDelete={(id) => dispatch(deleteTask(id))}
          onToggle={(id) => dispatch(toggleTask(id))}
        />
      ) : (
        <Empty />
      )}
    </>
  )
}

