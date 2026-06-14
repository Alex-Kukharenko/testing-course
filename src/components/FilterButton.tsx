type Props = {
  active: boolean
  hiddenCount: number
  onClick: () => void
}

export const FilterButton = ({ active, hiddenCount, onClick }: Props) => (
  <div>
    <button onClick={onClick}>{active ? 'Фильтр включён' : 'Фильтр'}</button>
    {active && hiddenCount > 0 && <span>Скрыто: {hiddenCount}</span>}
  </div>
)
