import { TodoItem } from './components/TodoItem/TodoItem.tsx';
import { TodoForm } from './components/TodoForm/TodoForm.tsx';
import './App.css'
import type { TodoItemType } from "./shared/types.ts";
import { useState } from "react";

const mockTodos: TodoItemType[] = [{
  id: 1,
  label: 'Сдать чекпоинт по проектно-технологической практике СРОЧНО !!!',
  isChecked: false
}, {
  id: 2,
  label: 'Сдать семестровку Кириллу!',
  isChecked: false
}, {
  id: 3,
  label: 'Купить хлеб и сосиски :)',
  isChecked: true
}]

function App() {
  const [todos, setTodos] = useState<TodoItemType[]>(mockTodos);
  const completedTodosCount = todos.filter((todo) => todo.isChecked).length;

  const handleTaskCheckedChange = (id: number) => {
    setTodos((prevState) => {
      return prevState.map((value) => {
        if (value.id === id) {
          return {
            ...value,
            isChecked: !value.isChecked
          }
        }

        return value;
      })
    });
  }

  const handleAddTodo = (label: string) => {
    const todoItem: TodoItemType = {
      id: Date.now(),
      label,
      isChecked: false
    }

    setTodos((prevState) => {
      return [todoItem, ...prevState];
    });
  }

  return (
    <main className="app">
      <section className="hero-section">
        <div className="brand">
          <img src="/taskflow-logo.svg" alt="TaskFlow" />
          <span>TaskFlow</span>
        </div>
        <div className="hero-content">
          <div>
            <p className="eyebrow">Личный список дел</p>
            <h1>Держите день под контролем</h1>
            <p className="hero-text">
              Добавляйте задачи, отмечайте готовое и сразу видите, сколько дел уже закрыто.
            </p>
          </div>
          <img className="hero-illustration" src="/productive-day.svg" alt="Иллюстрация списка задач" />
        </div>
      </section>

      <section className="todo-card" aria-label="Список задач">
        <div className="todo-card-header">
          <div>
            <p className="eyebrow">Сегодня</p>
            <h2>Мои задачи</h2>
          </div>
          <div className="progress-pill">
            {completedTodosCount}/{todos.length}
          </div>
        </div>

        <TodoForm onAdd={handleAddTodo} />

        <div className="todo-list">
          {todos.map((value) => (
            <TodoItem id={value.id} key={value.id} label={value.label} done={value.isChecked} onChange={handleTaskCheckedChange} />
          ))}
        </div>
      </section>
    </main>
  )
}

export default App
