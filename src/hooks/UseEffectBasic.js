import { useEffect, useState } from 'react'

const UseEffectBasic = () => {
  const [value, setValue] = useState(0)

   useEffect(() => {
    console.log('useEffect çağrıldı')
    if(value > 0){
     document.title = `Yeni Mesaj(${value})`
    }
   },[value])


  console.log('Bileşen render edildi')
  return (
    <>
      <h1>{value}</h1>
      <button onClick={() => setValue((pre) => pre + 1)}>Tıklayın</button>
    </>
  )
}
export default UseEffectBasic
