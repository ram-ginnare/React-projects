const listItems = ({ todoItems, setTodoItems }) => {
    // console.log(todoItems);
    // console.log(setTodoItems);
    const deleteItem = (id) => {
    setTodoItems(prev =>
      prev.filter(item => item.id !== id)
    )
  }
  return (
    <ul>
      {todoItems.map(item => (
        <li key={item.id}>
          {item.title}
          <button onClick={() => deleteItem(item.id)}>❌</button>
        </li>
      ))}
    </ul>
  )
}
export default listItems    