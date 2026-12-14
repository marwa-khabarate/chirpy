import type { ReactNode } from 'react'
import './Layout.css'

interface LayoutProps {
  header: ReactNode
  sidebar: ReactNode
  children: ReactNode
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <>
      {header}
      <div className="layout">
        <main>{children}</main>
        <aside>{sidebar}</aside>
      </div>
    </>
  )
}
