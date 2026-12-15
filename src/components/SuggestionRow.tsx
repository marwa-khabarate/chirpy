import type { User } from '../types'
import { Avatar } from './Avatar'

interface SuggestionRowProps {
  user: User
}

export function SuggestionRow({ user }: SuggestionRowProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={38} />
      <span className="user-row__meta">
        <strong className="user-row__name">{user.displayName}</strong>
        <span className="user-row__handle">@{user.username}</span>
      </span>
      <button type="button" className="btn btn--outline btn--sm" disabled>Suivre</button>
    </li>
  )
}
