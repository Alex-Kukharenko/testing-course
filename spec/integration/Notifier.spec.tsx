import { render, screen } from '@testing-library/react'
import { Notifier } from 'src/components/Notifier'

describe('Оповещение при выполнении задачи', () => {
  it('появляется и содержит заголовок задачи', () => {
    const onClose = jest.fn()

    render(<Notifier task="Купить молоко" open={true} onClose={onClose} />)

    expect(screen.getByText('Купить молоко')).toBeInTheDocument()
  })

  it('одновременно может отображаться только одно', () => {
    const onClose = jest.fn()

    const { rerender } = render(<Notifier task="Купить молоко" open={true} onClose={onClose} />)

    // Перерендериваем с другой задачей
    rerender(<Notifier task="Выгулять котэ" open={true} onClose={onClose} />)

    // Должно быть только одно оповещение
    const notifiers = screen.getAllByText(/./i, { selector: '.notifier-wrapper' })
    expect(notifiers.length).toBe(1)

    // И содержать новый заголовок
    expect(screen.getByText('Выгулять котэ')).toBeInTheDocument()
    expect(screen.queryByText('Купить молоко')).not.toBeInTheDocument()
  })
})
