import { Feed } from './components/Feed'
import { Header } from './components/Header'
import { Layout } from './components/Layout'
import { usePosts } from './hooks/usePosts'
import type { Post } from './types'

function App() {
  const { posts, loading, error } = usePosts()
  const feedPosts: Post[] = posts.map((post) => ({
    ...post,
    kind: 'text',
    author: { ...post.author, avatarUrl: '' },
    comments: 0,
  }))

  return (
    <Layout header={<Header followingCount={0} />} sidebar={null}>
      {loading && <p role="status">Chargement…</p>}
      {error && <p role="alert">Erreur : {error.message}</p>}
      {!loading && !error && (
        <Feed
          posts={feedPosts}
          query=""
          currentUserId=""
          toolbar={null}
        />
      )}
    </Layout>
  )
}

export default App
