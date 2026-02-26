import React from 'react'
import './InputBox.css'
const inputBox = (props) => {
    const [inputValue, setInputValue] = React.useState('');
    return (
        <div className="input-box"> 
            <input type="text" className="input-field" 
            placeholder="Enter todo item..." 
            value={inputValue} 
            onChange={(e) => setInputValue(e.target.value)  } 
            />
            <button className='add-btn' onClick={(e) => {
                props.setTodoItems(prevItems => [
                ...prevItems, 
                {
                    id: Date.now(),
                    title: inputValue
                }]);
                setInputValue('');
            }}>Add</button> 
        </div>
    )
}
export default inputBox