import React, { useState } from 'react'
import './AddTodo.css'
import {useDispatch} from 'react-redux'
import { addTodo } from '../features/todo/todoSlice';

const AddTodo = () => {
    const [input,setInput] = useState('');
    const dispatch = useDispatch();

    const addTodoHandler=()=>{
        // e.preventDefault();
        dispatch(addTodo(input));
        setInput('');
    }

  return (  
    <form action={addTodoHandler} className="field">
        <input type="text" className="input-field" 
        placeholder='Enter a todo..'
        
        value={input}
        onChange={(e)=> setInput(e.target.value)}/>

        <button type='submit' className="botton"
        >
            Add Todo
        </button>
    </form>
  )
}

export default AddTodo