import { Link } from 'react-router'
import type { User } from '../types'
import { Avatar } from './Avatar'

interface SuggestionRowProps {
  user: User
  followed: boolean
  onToggleFollow: () => void
}

export function SuggestionRow({ user, followed, onToggleFollow }: SuggestionRowProps) {
  return (
    <li className="user-row">
      <Avatar user={user} size={38} />
      <span className="user-row__meta">
        <Link className="user-row__name" to={`/profile/${encodeURIComponent(user.username)}`}>{user.displayName}</Link>
        <span className="user-row__handle">@{user.username}</span>
      </span>
      <button
        type="button"
        className="btn btn--outline btn--sm"
        aria-label={`Suivre ${user.displayName}`}
        aria-pressed={followed}
        onClick={onToggleFollow}
      >
        {followed ? 'Suivi' : 'Suivre'}
      </button>
    </li>
  )
}
