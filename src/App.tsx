import { useState } from 'react'
import { Feed } from './components/Feed'
import { FeedToolbar } from './components/FeedToolbar'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { NewPostForm } from './components/NewPostForm'
import { Sidebar } from './components/Sidebar'
import { useCreatePost } from './hooks/useCreatePost'
import { AuthProvider } from './context/AuthProvider'
import { useAuth } from './context/AuthContext'
import { usePosts } from './hooks/usePosts'
import { useToggleLike } from './hooks/useToggleLike'
import type { Post, SortMode } from './types'

function newestFirst(first: Post, second: Post) {
  return Date.parse(second.createdAt) - Date.parse(first.createdAt)
}

function FeedView() {
  const { data: posts = [], isPending, error, refetch } = usePosts()
  const { user } = useAuth()
  const creation = useCreatePost()
  const like = useToggleLike()
  const [query, setQuery] = useState('')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const [sortMode, setSortMode] = useState<SortMode>('recent')
  const [followingIds, setFollowingIds] = useState<string[]>([])

  const trimmedQuery = query.trim()
  const search = trimmedQuery.toLowerCase()
  const visiblePosts = posts
    .filter((post) => post.content.toLowerCase().includes(search) && (!favoritesOnly || post.favoritedByMe))
    .toSorted(sortMode === 'popular'
      ? (first, second) => second.likes - first.likes || newestFirst(first, second)
      : newestFirst)
  const authors = new Map(posts.map(({ author }) => [author.id, author]))
  const suggestions = [...authors.values()].filter((author) => author.id !== user?.id)

  function toggleFollow(userId: string) {
    setFollowingIds((previous) => previous.includes(userId)
      ? previous.filter((id) => id !== userId)
      : [...previous, userId])
  }

  async function createPost(content: string) {
    await creation.mutateAsync(content)
  }

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={<Sidebar users={suggestions} followingIds={followingIds} onToggleFollow={toggleFollow} />}
    >
      {user && <NewPostForm onCreate={createPost} pending={creation.isPending} />}
      {like.error && <p role="alert">{like.error.message}</p>}
      {isPending && <p role="status">Chargement…</p>}
      {error && (
        <div>
          <p role="alert">Erreur : {error.message}</p>
          <button type="button" className="btn btn--outline" onClick={() => { void refetch() }}>Réessayer</button>
        </div>
      )}
      {!isPending && (!error || posts.length > 0) && (
        <Feed
          posts={visiblePosts}
          query={trimmedQuery}
          favoritesOnly={favoritesOnly}
          currentUserId={user?.id ?? ''}
          onToggleLike={user && !like.isPending ? (id) => like.mutate(id) : undefined}
          toolbar={
            <FeedToolbar
              query={query}
              onQueryChange={setQuery}
              sortMode={sortMode}
              onSortChange={setSortMode}
              favoritesOnly={favoritesOnly}
              onToggleFavorites={() => setFavoritesOnly((active) => !active)}
            />
          }
        />
      )}
    </Layout>
  )
}

export default function App() {
  return <AuthProvider><FeedView /></AuthProvider>
}
