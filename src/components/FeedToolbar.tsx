import { useId } from 'react'
import type { SortMode } from '../types'
import './FeedToolbar.css'

interface FeedToolbarProps {
  query: string
  onQueryChange: (query: string) => void
  sortMode: SortMode
  onSortChange: (mode: SortMode) => void
}

export function FeedToolbar({ query, onQueryChange, sortMode, onSortChange }: FeedToolbarProps) {
  const searchId = useId()

  return (
    <div className="feed-toolbar">
      <label className="sr-only" htmlFor={searchId}>Rechercher dans le fil</label>
      <input
        id={searchId}
        className="feed-toolbar__search"
        type="search"
        value={query}
        placeholder="Rechercher dans le fil"
        onChange={(event) => onQueryChange(event.currentTarget.value)}
      />
      <div className="segmented" role="group" aria-label="Trier les publications">
        <button type="button" className="segmented__btn" aria-pressed={sortMode === 'recent'} onClick={() => onSortChange('recent')}>
          Récents
        </button>
        <button type="button" className="segmented__btn" aria-pressed={sortMode === 'popular'} onClick={() => onSortChange('popular')}>
          Populaires
        </button>
      </div>
    </div>
  )
}
