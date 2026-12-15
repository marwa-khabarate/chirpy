import { useState } from 'react'
import { Feed } from './components/Feed'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { NewPostForm } from './components/NewPostForm'
import { Sidebar } from './components/Sidebar'
import { currentUser, posts as initialPosts, users } from './data/seed'
import type { Post } from './types'

function App() {
  const [posts, setPosts] = useState<Post[]>(initialPosts)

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

  return (
    <Layout header={<Header />} sidebar={<Sidebar users={users} />}>
      <NewPostForm onCreate={handleCreate} />
      <Feed posts={posts} onToggleLike={toggleLike} />
    </Layout>
  )
}

export default App
