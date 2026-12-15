import { useState } from 'react'

const initialTodos = [
  { id: 'a', text: 'Apprendre React' },
  { id: 'b', text: 'Finir le TP' },
  { id: 'c', text: 'Se reposer' },
]

export function Todos() {
  const [todos, setTodos] = useState(initialTodos)

  function remove(id: string) {
    setTodos((previous) => previous.filter((todo) => todo.id !== id))
  }

  return (
    <ul>
      {todos.map((todo) => (
        <li key={todo.id}>
          <input defaultValue={todo.text} aria-label={`Texte de la tâche ${todo.id}`} />
          <button type="button" onClick={() => remove(todo.id)}>Supprimer</button>
        </li>
      ))}
    </ul>
  )
}
