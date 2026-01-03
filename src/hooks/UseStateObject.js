import { useState } from 'react'

const UseStateObject = () => {
  const [person, setPerson] = useState({
    name: 'murat',
    age: 38,
    text: 'hello',
  })
  
const [name,setName] = useState("murat")
const [age,setAge] = useState(38)
const [text,setText] = useState("hello")

  const changeText = ()=>{
    // setPerson({...person,text:"hello world"})
    setText("hello world")
  }
  return (
    <>
      <h3>{name}</h3>
      <h3>{age}</h3>
      <h3>{text}</h3>
      <button onClick={changeText}>Metni değiştir</button>
    </>
  )
}
export default UseStateObject
