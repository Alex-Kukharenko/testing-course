import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { App } from '@/App'
import { store } from '@/store/configureStore'
import { reset } from '@/store/taskSlice'

describe('Список задач', () => {
  beforeEach(() => {
    store.dispatch(reset())
  })
  // Создаём приложение с задачами
  const setup = async () => {
    jest.useRealTimers()
    render(<App />)
    const user = userEvent.setup()

    // Добавляем невыполненную задачу
    const input = screen.getByRole('textbox')
    const addButton = screen.getByRole('button', { name: /добавить/i })
    await user.type(input, 'Купить мороженку')

    await user.click(addButton)

    // Добавляем ещё одну невыполненную
    await user.type(input, 'Выгулять котэ')
    await user.click(addButton)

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

    // Должны быть видны обе задачи
    expect(screen.getByText('Купить мороженку')).toBeInTheDocument()
    expect(screen.getByText('Выгулять котэ')).toBeInTheDocument()
  })

  // Собственный кейс:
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

