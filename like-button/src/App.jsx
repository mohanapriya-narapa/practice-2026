import { useState } from 'react'
import './App.css'

export default function App() {
  const [liked, setLiked] = useState(false)

  function handleClick() {
    setLiked(current => !current)
  }

  return (
    <main className="like-demo">
      <button
        type="button"
        className={liked ? 'like-button liked' : 'like-button'}
        aria-pressed={liked}
        onClick={handleClick}
      >
        <span aria-hidden="true">♡</span>
        Like
      </button>
    </main>
  )
}
