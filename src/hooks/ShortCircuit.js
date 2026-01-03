import { useState } from 'react'

const ShortCircuit = () => {
  const [text, setText] = useState('Namık')
  const [isError, setIsError] = useState(false)
  return (
    <>
      <button onClick={() => setIsError((pre) => !pre)}>Toggle Error</button>
      {isError && <h1>Error...</h1>}
      {isError ? (
        <p>Hata var...</p>
      ) : (
        <div>
          <h2>Hata yok</h2>
        </div>
      )}
    </>
  )
}
export default ShortCircuit
