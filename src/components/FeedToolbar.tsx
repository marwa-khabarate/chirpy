import { useId } from 'react'
import type { SortMode } from '../types'
import './FeedToolbar.css'

interface FeedToolbarProps {
  query: string
  onQueryChange: (query: string) => void
  sortMode: SortMode
  onSortChange: (mode: SortMode) => void
  favoritesOnly: boolean
  onToggleFavorites: () => void
}

export function FeedToolbar({ query, onQueryChange, sortMode, onSortChange, favoritesOnly, onToggleFavorites }: FeedToolbarProps) {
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
      <button type="button" className="btn btn--outline btn--sm" aria-pressed={favoritesOnly} onClick={onToggleFavorites}>Favoris</button>
    </div>
  )
}
