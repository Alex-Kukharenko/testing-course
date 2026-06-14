import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from '../../src/App'
import { store } from '../../src/store/configureStore'
import { reset } from '../../src/store/taskSlice'

describe('Лимит невыполненных задач', () => {
  beforeEach(() => {
    store.dispatch(reset())
  })

  it('нельзя добавить больше 10 невыполненных задач', async () => {
    jest.useRealTimers()
    render(<App />)
    const user = userEvent.setup()

    const input = screen.getByRole('textbox')
    const addButton = screen.getByRole('button', { name: /добавить/i })

    // Добавляем 11 задач
    for (let i = 1; i <= 11; i++) {
      await user.type(input, `Задача ${i}`)
      await user.click(addButton)
    }

    // В списке должно быть максимум 10 невыполненных
    const listItems = screen.getAllByRole('listitem')
    expect(listItems.length).toBeLessThanOrEqual(10)
  })
})
