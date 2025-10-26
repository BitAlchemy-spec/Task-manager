import React, { useState, useEffect } from 'react';
import { v4 as uuidv4 } from 'uuid'; // Импорт для генерации уникальных ID
import styles from './App.module.css'; // Импорт модульных стилей

// SVG иконка поиска
const SearchIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={styles.card__searchIconSvg} 
  >
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
  </svg>
);

function App() {
  // Состояние для хранения списка задач. Инициализируется из localStorage.
  // Если в localStorage нет задач, используется пустой массив.
  const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
  });

  // Состояние для хранения текста новой задачи, вводимого пользователем.
  const [newTaskTitle, setNewTaskTitle] = useState('');

  // Состояние для хранения текста поиска, вводимого пользователем.
  const [searchTerm, setSearchTerm] = useState('');

  // Эффект, который запускается каждый раз, когда массив `tasks` изменяется.
  // Он сохраняет текущий список задач в localStorage.
  useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks]); // Зависимость от `tasks` гарантирует, что эффект сработает при каждом изменении списка задач.

  // Обработчик добавления новой задачи.
  const handleAddTask = () => {
    // Проверяем, что поле ввода новой задачи не пустое после удаления пробелов.
    if (newTaskTitle.trim()) {
      const newId = uuidv4(); // Генерируем уникальный ID для новой задачи.
      // Обновляем состояние `tasks`, добавляя новую задачу в конец массива.
      // `completed: false` добавлено по умолчанию, хотя функция выполнения задач убрана,
      // это может быть полезно для будущих расширений.
      setTasks([...tasks, { id: newId, title: newTaskTitle, completed: false }]);
      setNewTaskTitle(''); // Очищаем поле ввода после добавления задачи.
      alert(`Задача "${newTaskTitle}" добавлена!`); // Выводим оповещение пользователю.
    } else {
      alert('Пожалуйста, введите название задачи.'); // Оповещение, если поле пустое.
    }
  };

  // Обработчик удаления задачи по её ID.
  const handleDeleteTask = (id) => {
    // Находим задачу по ID, чтобы получить её название для оповещения.
    const taskToDelete = tasks.find(task => task.id === id);
    // Запрашиваем подтверждение у пользователя перед удалением.
    if (window.confirm(`Вы уверены, что хотите удалить задачу "${taskToDelete.title}"?`)) {
      // Обновляем состояние `tasks`, отфильтровывая удаляемую задачу.
      setTasks(tasks.filter(task => task.id !== id));
      alert(`Задача "${taskToDelete.title}" удалена!`); // Оповещение об успешном удалении.
    }
  };

  // Обработчик для показа первой незавершенной задачи (сейчас все задачи "незавершенные").
  const handleShowFirstIncomplete = () => {
    // Находим первую задачу, которая не помечена как выполненная (в текущей логике это первая задача).
    const firstIncomplete = tasks.find(task => !task.completed);
    if (firstIncomplete) {
      alert(`Первая незавершенная задача: "${firstIncomplete.title}"`); // Оповещение с названием задачи.
    } else {
      alert('Все задачи выполнены!'); // Оповещение, если задач нет или все "выполнены" (неактуально здесь).
    }
  };

  // Фильтрация задач на основе поискового запроса.
  // Создает новый массив задач, которые содержат `searchTerm` в своем названии (без учета регистра).
  const filteredTasks = tasks.filter(task =>
    task.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Подсчет количества незавершенных задач (в текущей логике это все задачи).
  const incompleteTasksCount = tasks.filter(task => !task.completed).length;
  // Общее количество всех задач.
  const totalTasksCount = tasks.length;

  return (
    <div className={styles.wrapper}> {/* Главный контейнер для центрирования карточки */}
      <div className={styles.card}> {/* Карточка, содержащая UI списка задач */}
        <h1 className={styles.card__title}>Task Manager</h1> {/* Заголовок приложения */}

        {/* Группа для ввода новой задачи и кнопки "Add" */}
        <div className={styles.card__inputGroup}>
          <input
            type="text"
            className={styles.card__input}
            placeholder="New task title"
            value={newTaskTitle}
            onChange={(e) => setNewTaskTitle(e.target.value)} // Обновление состояния при вводе
            onKeyPress={(e) => { if (e.key === 'Enter') handleAddTask(); }} // Добавление по нажатию Enter
          />
          <button className={styles.card__button} onClick={handleAddTask}>Add</button>
        </div>

        {/* Группа для поля поиска и иконки поиска */}
        <div className={styles.card__inputGroup}>
          <input
            type="text"
            className={styles.card__input}
            placeholder="Search task"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)} // Обновление состояния поиска при вводе
          />
          {/* Встроенная SVG иконка поиска */}
          <SearchIcon />
        </div>

        {/* Сводка по задачам */}
        <p className={styles.card__summary}>
          Total tasks: <strong className={styles.card__summaryValue}>{totalTasksCount}</strong>
        </p>

        {/* Кнопка для показа первой незавершенной задачи */}
        <button
          className={`${styles.card__button} ${styles['card__button--block']}`} // Классы для стилизации кнопки
          onClick={handleShowFirstIncomplete} // Обработчик клика
          disabled={incompleteTasksCount === 0} // Кнопка отключается, если нет задач
        >
          Show first incomplete task
        </button>

        {/* Контейнер для списка задач */}
        <div className={styles.card__tasks}>
          {/* Сообщение, если задач нет и нет поискового запроса */}
          {filteredTasks.length === 0 && !searchTerm && (
            <p className={styles.card__noTasks}>There are no tasks yet</p>
          )}

          {/* Сообщение, если нет задач, соответствующих поисковому запросу */}
          {filteredTasks.length === 0 && searchTerm && (
            <p className={styles.card__noTasks}>No tasks found for "{searchTerm}"</p>
          )}

          {/* Отображение отфильтрованных задач */}
          {filteredTasks.map(task => (
            <div
              key={task.id} // Уникальный ключ для каждой задачи, важный для React
              className={`${styles.task} ${styles['task--simple']}`} // Классы для стилизации задачи
            >
              <span className={styles.task__title}>{task.title}</span> {/* Название задачи */}
              <button
                className={styles.task__deleteButton}
                onClick={(e) => {
                  e.stopPropagation(); // Предотвращает всплытие события (если бы task был кликабельным)
                  handleDeleteTask(task.id); // Обработчик удаления задачи
                }}
              >
                ✕ 
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;