import type { User } from './A7'

interface UserIdentityProps {
  user: User
}

export function UserIdentity({ user }: UserIdentityProps) {
  return (
    <div>
      {user.avatarUrl && <img src={user.avatarUrl} alt="" />}
      <strong>{user.displayName}</strong>
      <span>@{user.username}</span>
      <p>{user.bio}</p>
    </div>
  )
}
