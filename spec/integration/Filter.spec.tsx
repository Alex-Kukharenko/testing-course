import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from '../../src/App'

describe('Список задач', () => {
  // Создаём приложение с задачами
  const setup = async () => {
    render(<App />)
    const user = userEvent.setup()

    // Добавляем невыполненную задачу
    const input = screen.getByRole('textbox')
    await user.type(input, 'Купить мороженку')
    await user.keyboard('{Enter}')

    // Добавляем ещё одну невыполненную
    await user.type(input, 'Выгулять котэ')
    await user.keyboard('{Enter}')

    // Выполняем первую задачу (ставим галочку)
    const checkbox = screen.getAllByRole('checkbox')[0]
    await user.click(checkbox)

    return { user }
  }

  it('с включенным фильтром', async () => {
    const { user } = await setup()

    // Нажимаем кнопку фильтра
    const filterButton = screen.getByRole('button', { name: /фильтр/i })
    await user.click(filterButton)

    // Выполненная задача должна исчезнуть
    expect(screen.queryByText('Купить мороженку')).not.toBeInTheDocument()
    // Невыполненная остаётся
    expect(screen.getByText('Выгулять котэ')).toBeInTheDocument()
  })

  it('с выключенным фильтром', async () => {
    const { user } = await setup()

    const filterButton = screen.getByRole('button', { name: /фильтр/i })

    // Включаем фильтр...
    await user.click(filterButton)
    // ...и выключаем
    await user.click(filterButton)

    // Теперь должны быть видны обе задачи
    expect(screen.getByText('Купить молоко')).toBeInTheDocument()
    expect(screen.getByText('Выгулять собаку')).toBeInTheDocument()
  })

  // Твой собственный кейс:
  // Как пользователь, я хочу видеть счётчик скрытых задач при включённом фильтре,
  // чтобы знать, сколько выполненных задач скрыто
  it('показывает количество скрытых задач при включённом фильтре', async () => {
    const { user } = await setup()

    const filterButton = screen.getByRole('button', { name: /фильтр/i })
    await user.click(filterButton)

    // Ожидаем текст вида "Скрыто: 1"
    expect(screen.getByText(/скрыто: 1/i)).toBeInTheDocument()
  })
})

