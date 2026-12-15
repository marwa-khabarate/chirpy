import type { User } from '../types'
import { SuggestionRow } from './SuggestionRow'
import './SuggestionList.css'

interface SidebarProps {
  users: User[]
  followingIds: string[]
  onToggleFollow: (userId: string) => void
}

export function Sidebar({ users, followingIds, onToggleFollow }: SidebarProps) {
  return (
    <section className="suggestions" aria-labelledby="suggestions-title">
      <h2 id="suggestions-title" className="suggestions__title">Qui suivre</h2>
      <ul className="suggestions__list">
        {users.map((user) => (
          <SuggestionRow
            key={user.id}
            user={user}
            followed={followingIds.includes(user.id)}
            onToggleFollow={() => onToggleFollow(user.id)}
          />
        ))}
      </ul>
    </section>
  )
}
