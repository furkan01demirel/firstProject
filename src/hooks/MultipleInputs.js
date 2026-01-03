import { useState } from 'react'

const MultipleInputs = () => {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [age, setAge] = useState('')
  const [people, setPeople] = useState([])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (name && email) {
      const person = { id: crypto.randomUUID(), name, email }
      setPeople([...people, person])
      setEmail('')
      setName('')
    } else {
      console.log('Boş değer var')
    }
  }
  return (
    <>
      <article>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor='name'>Name:</label>
            <input
              type='text'
              id='name'
              name='name'
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor='email'>Email:</label>
            <input
              type='email'
              id='email'
              name='email'
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
          <div>
            <label htmlFor='age'>Age:</label>
            <input
              type='number'
              id='age'
              name='age'
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>
          <button>Kişi Ekle</button>
        </form>
        {people.map((person) => {
          const { name, email, id } = person
          return (
            <div key={id}>
              <h4>{name}</h4>
              <p>{email}</p>
            </div>
          )
        })}
      </article>
    </>
  )
}
export default MultipleInputs
