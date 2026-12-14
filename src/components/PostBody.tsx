interface PostBodyProps {
  content: string
}

export function PostBody({ content }: PostBodyProps) {
  return <p className="post-text">{content}</p>
}
