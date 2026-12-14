import { UserActions } from './UserActions'
import { UserIdentity } from './UserIdentity'

export interface User {
  id: string
  displayName: string
  username: string
  avatarUrl: string
  bio: string
}

interface UserCardProps {
  user: User
}

export function UserCard({ user }: UserCardProps) {
  return (
    <article>
      <UserIdentity user={user} />
      <UserActions userId={user.id} />
    </article>
  )
}
