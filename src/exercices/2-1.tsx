import { useState } from 'react'

export function Counter() {
  const [count, setCount] = useState(0)

  function addThree() {
    setCount((value) => value + 1)
    setCount((value) => value + 1)
    setCount((value) => value + 1)
  }

  return <button type="button" onClick={addThree}>+3 ({count})</button>
}
