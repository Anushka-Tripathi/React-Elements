import { useState } from "react"

const LiveInput = () => {
    const [name, setName] = useState('')

  return (
    <div>
      <input
        type="text"
        placeholder="Type your name..."
        value={name}
        onChange={e => setName(e.target.value)}
      />
      {name && <p>Hello, <strong>{name}</strong>!</p>}
    </div>
  )
}

export default LiveInput