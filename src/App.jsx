import { useState } from 'react'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='Inputfield'>
        <input type="text" />
        <button>ADD</button>
      </div>
      <div className='todoList'>
        <div className="todoItem">
          <input type="checkbox" name="checkTodo" id="x" />
          <p>Itemname</p>
          <button>Delete</button>
        </div>
      </div>
    </>
  )
}

export default App
