interface UserActionsProps {
  userId: string
}

export function UserActions({ userId }: UserActionsProps) {
  return (
    <div data-user-id={userId}>
      <button type="button">Suivre</button>
      <button type="button">Message</button>
    </div>
  )
}
