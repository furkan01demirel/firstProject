import { useState } from "react"

const UseStateBasic = () => {
 // console.log(useState("hello world"));
 // const state = useState(1)[0] //1
 // const setter = useState(1)[1]
 // console.log(state,setter); re-render
const [text,setText] = useState("Engin") //["Engin",f]
const handleClick = ()=>{
 if(text === "Engin"){
  setText("Namık")
 }else{
  setText("Engin")
 }
}
  return (
    <>
    <h1>{text}</h1>
    <button onClick={handleClick}>Başlığı değiştir</button>
    </>
  )
}
export default UseStateBasic