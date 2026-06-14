type Props = {
  active: boolean
  onClick: () => void
}

export const FilterButton = ({ active, onClick }: Props) => (
  <button onClick={onClick}>{active ? 'Фильтр включён' : 'Фильтр'}</button>
)
