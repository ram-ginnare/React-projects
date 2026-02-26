import InputBox from '../inputBox/inputBox.jsx'
import ListItems from '../listItems/ListItems.jsx'
import { useState } from 'react'
function Todo(props) {
  const [todoItems, setTodoItems] = useState([])
  props.setItem(todoItems.length);
  return (
    <>
      <div>Todo List</div>
      <InputBox setTodoItems={setTodoItems} />  
      <ListItems todoItems={todoItems} setTodoItems={setTodoItems}/>
    </>
  )
}
export default Todo