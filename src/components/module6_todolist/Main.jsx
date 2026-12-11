import React from 'react';
import { useState } from 'react';

const Main = () => {
    const [notes, setNotes] = useState([]); //  State for storing notes
    const [search, setSearch] = useState(''); // текст в строке поиска
    const [filter, setFilter] = useState('All'); // выбранный фильтр (All, Complete, Incomplete)
    const [editIndex, setEditIndex] = useState(null); // индекс заметки, которую нужно изменить, когда нажимаем кнопку он по индексу работает
    const [showAddNote, setShowAddNote] = useState(false); // состояние отображения формы добавления заметки
    const [text, setText] = useState(''); // текст в поле ввода новой заметки

    const addNote = () => { // Функция для добавления новой заметки
        if (text.trim() !== '') { // убираем пробелы и проверяем, пустой или нет крч
            setNotes([...notes, { index: Date.now(), text, completed: false }]); // добавляем новую заметку в массив notes, там есть параметры индекс, текст и completed
            // три точки ноутс значит мы берем все заметки, которые уже есть и добавляем новую заметку в конец массива
            setText(''); // Очищаем поле ввода
            setShowAddNote(false); // Закрываем форму добавления заметки
        }
    }

    const removeNote = (index) => { // проверяет та ли что нажата 
        setNotes(notes.filter((_, i) => i !== index)); // Удаляем заметку по индексу, если индекс не совпадает с текущим
    }

    const toggleComplete = (index) => {
        setNotes(notes.map((note, i) => i === index ? { ...note, completed: !note.completed } : note)); // Переключаем состояние completed для заметки по индексу
                                                                                            // либо как есть оставляем
        // у каждой заметки спрашиваем 
    }


    const foundNotes = notes.filter((note) => note.text.toLowerCase().includes(search.toLowerCase())); // Фильтруем заметки по тексту поиска

    const visibleNotes = foundNotes.filter((note) => { 
        if (filter === 'Complete') {
            return note.completed;
        }
        if (filter === 'Incomplete') {
            return !note.completed;
        }
        return true;
    });


    const editNote = (index, newText) => {
        setNotes(notes.map((note, id) => id === index ? { ...note, text: newText } : note))
    }



    return (
        <main>
            <h1 className="todo-title">TODO LIST</h1>
            <div className="search-container">
                <div className="search-bar">
                    <input type="text" placeholder="Search note..." value={search} onChange={(e) => setSearch(e.target.value)} />
                    <img src="./public/module6_todolist/searchicon.svg" alt="Search" />
                </div>
                <div className="category-filter">
                    <select value={filter} onChange={(e) => setFilter(e.target.value)}>
                        <option>All</option>
                        <option>Complete</option>
                        <option>Incomplete</option>
                    </select>
                </div>
            </div>
            {search !== '' && (
                <div className="search-results">
                    {foundNotes.length === 0
                        ? (
                            <p className="no-results">No results found</p>
                        )
                        : (foundNotes.map((note) => (
                            <p key={note.index} onClick={() => setSearch(note.text)}>
                                {note.text}
                            </p>
                        )))}
                </div>
            )}

            {visibleNotes.length === 0
                ? (<img src="./public/module6_todolist/empty-state.svg" alt="Empty State" />)
                : (visibleNotes.map((note, index) => ( // отображаем заметки, которые соответствуют фильтру и поиску
                    <li key={index}>
                        <input
                            type="checkbox"
                            checked={note.completed}
                            onChange={() => toggleComplete(index)}
                            onKeyDown={(e) => e.key === 'Enter' && setEditIndex(null)}
                        />
                        {editIndex === index // если индекс заметки совпадает с индексом редактируемой заметки, то отображаем поле ввода для редактирования текста
                            ? (
                                <input className="edit-input" type="text" value={note.text} onChange={(e) => editNote(index, e.target.value)} />
                            )
                            : (
                                <span className={note.completed ? 'completed' : ''}>
                                    {note.text}
                                </span>
                            )}
                        <div className="note-buttons">
                            <button className="change-btn" onClick={() => setEditIndex(editIndex === index ? null : index)}>
                                <img className="change-icon" src="./public/module6_todolist/changeicon.svg" alt="Change" />
                            </button>
                            <button className="delete-btn" onClick={() => removeNote(index)}>
                                <img className="delete-icon" src="./public/module6_todolist/deleteicon.svg" alt="Delete" />
                            </button>
                        </div>

                    </li>
                )))}
            <button className="add-note-btn" onClick={() => setShowAddNote(true)}>+</button>

            {showAddNote && (
                <div className="overlay">
                    <div className="add-note-container">
                        <h1 className="todo-title">NEW NOTE</h1>
                        <input className="note-input" type="text" placeholder="Add a new note..." value={text} onChange={(e) => setText(e.target.value)} />
                        <div className="add-note-actions">
                            <button className="btn cancel-btn" onClick={() => setShowAddNote(false)}>CANCEL</button>
                            <button className="btn apply-btn" onClick={addNote}>APPLY</button>
                        </div>
                    </div>
                </div>)}
        </main>


    )
}
export default Main;