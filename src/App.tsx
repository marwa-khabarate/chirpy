import { useState } from 'react'
import { Feed } from './components/Feed'
import { FeedToolbar } from './components/FeedToolbar'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { NewPostForm } from './components/NewPostForm'
import { Sidebar } from './components/Sidebar'
import { currentUser, posts as initialPosts, users } from './data/seed'
import type { Post, SortMode } from './types'

const suggestions = users.filter((user) => user.id !== currentUser.id)

function newestFirst(first: Post, second: Post) {
  return Date.parse(second.createdAt) - Date.parse(first.createdAt)
}

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts)
  const [query, setQuery] = useState('')
  const [sortMode, setSortMode] = useState<SortMode>('recent')
  const [followingIds, setFollowingIds] = useState<string[]>([])

  const trimmedQuery = query.trim()
  const search = trimmedQuery.toLowerCase()
  const matchingPosts = posts.filter((post) => post.content.toLowerCase().includes(search))
  const visiblePosts = matchingPosts.toSorted(sortMode === 'popular'
    ? (first, second) => second.likes - first.likes || newestFirst(first, second)
    : newestFirst)

  function toggleLike(postId: string) {
    setPosts((previous) => previous.map((post) => post.id === postId
      ? { ...post, likedByMe: !post.likedByMe, likes: post.likes + (post.likedByMe ? -1 : 1) }
      : post))
  }

  function handleCreate(content: string) {
    const post: Post = {
      kind: 'text',
      id: crypto.randomUUID(),
      author: currentUser,
      content,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      likedByMe: false,
    }
    setPosts((previous) => [post, ...previous])
  }

  function deletePost(postId: string) {
    setPosts((previous) => previous.filter((post) => post.id !== postId || post.author.id !== currentUser.id))
  }

  function toggleFollow(userId: string) {
    setFollowingIds((previous) => previous.includes(userId)
      ? previous.filter((id) => id !== userId)
      : [...previous, userId])
  }

  return (
    <Layout
      header={<Header followingCount={followingIds.length} />}
      sidebar={<Sidebar users={suggestions} followingIds={followingIds} onToggleFollow={toggleFollow} />}
    >
      <NewPostForm onCreate={handleCreate} />
      <Feed
        posts={visiblePosts}
        query={trimmedQuery}
        currentUserId={currentUser.id}
        onToggleLike={toggleLike}
        onDelete={deletePost}
        toolbar={<FeedToolbar query={query} onQueryChange={setQuery} sortMode={sortMode} onSortChange={setSortMode} />}
      />
    </Layout>
  )
}

export default App
