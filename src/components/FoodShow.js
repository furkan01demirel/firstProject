import { useState } from "react"
import FoodEdit from "./FoodEdit"

const FoodShow = ({food,onDelete,onEdit}) => {
 const [showEdit,setShowEdit]  = useState(false)
  const handleDeleteClick = ()=>{
    onDelete(food.id)
  }
  const handleEditClick = ()=>{
    setShowEdit(pre=>!pre)
  }
  const handleSubmit = (id,newTitle)=>{
    setShowEdit(false)
    onEdit(id,newTitle)
  }
  let content = showEdit ? <FoodEdit onSubmit={handleSubmit} food={food}/> : <h3>{food.title}</h3>
  return (
    <div className='food-show'>
      <div
        className='food-background'
        style={{
          backgroundImage: `url(https://picsum.photos/seed/${food.id}/200/300)`,
        }}
      ></div>
      <div className='food-content'>{content}</div>
      <div className='actions'>
        <button className='delete' onClick={handleDeleteClick}>
          Delete
        </button>
        <button className='edit' onClick={handleEditClick}></button>
      </div>
    </div>
  )
}
export default FoodShow