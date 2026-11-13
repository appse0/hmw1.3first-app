// фильтр по категориям
const FilterCategory = ({setSelected}) => {
    return (
        <div>
            <button onClick={() => setSelected('Все')}>Все</button>
            <button onClick={() => setSelected('Книги')}>Книги</button>
            <button onClick={() => setSelected('Одежда')}>Одежда</button>
            <button onClick={() => setSelected('Электроника')}>Электроника</button>
        </div>
    )
}
export default FilterCategory 