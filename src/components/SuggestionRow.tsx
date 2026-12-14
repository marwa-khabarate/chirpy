import type { User } from '../types'
import { Avatar } from './Avatar'

interface SuggestionRowProps {
  user: User
}

export function SuggestionRow({ user }: SuggestionRowProps) {
  return (
    <li className="suggestion-row">
      <Avatar user={user} size={38} />
      <span className="suggestion-identity">
        <strong>{user.displayName}</strong>
        <span>@{user.username}</span>
      </span>
      <button type="button" disabled aria-label={`Suivre ${user.displayName}`}>Suivre</button>
    </li>
  )
}
