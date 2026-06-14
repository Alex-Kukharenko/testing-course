import { render, screen } from '@testing-library/react'
import ue from '@testing-library/user-event'
import { Item } from 'src/components/Item'

describe('Элемент списка задач', () => {
  const userEvent = ue.setup({
    advanceTimers: jest.advanceTimersByTime,
  })

  const baseProps = {
    id: '1',
    onDelete: jest.fn(),
    onToggle: jest.fn(),
  }

  it('название не должно быть больше 32 символов', () => {
    const longHeader = 'А'.repeat(33)
    render(<Item {...baseProps} header={longHeader} done={false} />)

    const label = document.querySelector('label[for="1"]')
    expect(label!.textContent!.length).toBeLessThanOrEqual(32)
  })

  it('название не должно быть пустым', () => {
    render(<Item {...baseProps} header="Купить молоко" done={false} />)

    const label = screen.getByText('Купить молоко')
    expect(label.textContent).not.toBe('')
  })
  it('нельзя удалять невыполненные задачи', () => {
    render(<Item {...baseProps} header="Купить молоко" done={false} />)

    const deleteButton = screen.getByRole('button')
    expect(deleteButton).toBeDisabled()
  })

  it('выполненную задачу можно удалить', () => {
    render(<Item {...baseProps} header="Купить молоко" done={true} />)

    const deleteButton = screen.getByRole('button')
    expect(deleteButton).not.toBeDisabled()
  })

  it('соответствует снапшоту', () => {
    const { asFragment } = render(<Item {...baseProps} header="Купить молоко" done={false} />)
    expect(asFragment()).toMatchSnapshot()
  })
})

