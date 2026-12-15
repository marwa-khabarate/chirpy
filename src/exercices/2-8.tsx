import { useState } from 'react'

interface CounterButtonProps {
  label: string
  value: number
  onIncrement: () => void
}

function CounterButton({ label, value, onIncrement }: CounterButtonProps) {
  return <button type="button" onClick={onIncrement}>{label} ({value})</button>
}

export function CounterSum() {
  const [a, setA] = useState(0)
  const [b, setB] = useState(0)

  return (
    <>
      <CounterButton label="A" value={a} onIncrement={() => setA((value) => value + 1)} />
      <CounterButton label="B" value={b} onIncrement={() => setB((value) => value + 1)} />
      <p>Somme : {a + b}</p>
    </>
  )
}
