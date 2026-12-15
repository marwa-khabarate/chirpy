import type { Post } from '../types'
import { PostCard } from './PostCard'
import './Feed.css'

interface FeedProps {
  posts: Post[]
  onToggleLike: (postId: string) => void
}

export function Feed({ posts, onToggleLike }: FeedProps) {
  return (
    <section className="feed" aria-labelledby="feed-title">
      <h2 id="feed-title">Fil d’actualité</h2>
      {posts.length === 0
        ? <p className="feed-empty">Aucun post pour l’instant.</p>
        : posts.map((post) => (
          <PostCard key={post.id} post={post} onToggleLike={() => onToggleLike(post.id)} />
        ))}
    </section>
  )
}
