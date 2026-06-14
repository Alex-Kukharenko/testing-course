import { render, screen } from '@testing-library/react'
import { List } from 'src/components/List'
import type { Task } from '@/utils/types'

it('отображение списка задач', () => {
  const onDelete = jest.fn()
  const onToggle = jest.fn()

  const items: Task[] = [
    {
      id: '1',
      header: 'купить хлеб',
      done: false,
    },
    {
      id: '2',
      header: 'купить молоко',
      done: false,
    },
    {
      id: '3',
      header: 'выгулять собаку',
      done: true,
    },
  ]

  const { rerender, asFragment } = render(
    <List items={items} onDelete={onDelete} onToggle={onToggle} />,
  )
  const firstRender = asFragment()

  items.pop()

  rerender(<List items={items} onDelete={onDelete} onToggle={onToggle} />)
  const secondRender = asFragment()

  expect(firstRender).toMatchDiffSnapshot(secondRender)
})

it('Список содержит не больше 10 невыполненных задач', () => {
  const onDelete = jest.fn()
  const onToggle = jest.fn()

  // Создаём 11 невыполненных задач
  const items: Task[] = Array.from({ length: 11 }, (_, i) => ({
    id: String(i),
    header: `Задача ${i + 1}`,
    done: false,
  }))

  render(<List items={items} onDelete={onDelete} onToggle={onToggle} />)

  // В списке должно быть максимум 10 элементов
  const listItems = screen.getAllByRole('listitem')
  expect(listItems.length).toBeLessThanOrEqual(10)
})

