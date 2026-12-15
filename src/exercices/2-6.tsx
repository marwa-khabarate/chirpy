interface NotificationsProps {
  count: number
}

export function Notifications({ count }: NotificationsProps) {
  return <>{count > 0 && <span className="badge">{count} notifications</span>}</>
}
