import { useId, useState } from 'react'
import type { Post } from '../types'

interface SearchablePostsProps {
  posts: Post[]
}

export function SearchablePosts({ posts }: SearchablePostsProps) {
  const [query, setQuery] = useState('')
  const inputId = useId()
  const term = query.trim().toLowerCase()
  const results = posts.filter((post) => post.content.toLowerCase().includes(term))

  return (
    <>
      <label htmlFor={inputId}>Rechercher un post</label>
      <input id={inputId} type="search" value={query} onChange={(event) => setQuery(event.currentTarget.value)} />
      <ul>{results.map((post) => <li key={post.id}>{post.content}</li>)}</ul>
    </>
  )
}
