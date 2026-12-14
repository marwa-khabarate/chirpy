import type { User } from '../types'
import { SuggestionRow } from './SuggestionRow'
import './Sidebar.css'

interface SidebarProps {
  users: User[]
}

export function Sidebar({ users }: SidebarProps) {
  return (
    <section className="sidebar" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title">Qui suivre</h2>
      <ul>
        {users.map((user) => <SuggestionRow key={user.id} user={user} />)}
      </ul>
    </section>
  )
}
