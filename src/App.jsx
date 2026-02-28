import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const [text, setText] = useState('')
  const [todos, setTodos] = useState([])
  const [error, setError] = useState('')

  //read
  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then((res) => res.json())
      .then((res) => setTodos(res)
      )
  }, [])


  //create
  const addTodo = () => {
    if (!text.trim()) {
      setError('Դաշտը չի կարող դատարկ լինել')
      return
    }

    fetch('https://jsonplaceholder.typicode.com/todos', {
      method: "POST",
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({title: text, completed: false })
    }).then((res) => res.json())
      .then((res) => {
        setTodos((prev) => [res, ...prev])
        setText('')
        setError('')
      })
  }

  //delete
  const removeTodo = (id) => {
    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: 'DELETE',
    })
    setTodos(prev => prev.filter(todo => todo.id !== id))
  }


  //update
  const changeTodo = ({ id, completed }) => {
    setTodos(prev => prev.map(todo =>
      todo.id === id ? { ...todo, completed: !completed } : todo
    ))

    fetch(`https://jsonplaceholder.typicode.com/todos/${id}`, {
      method: 'PATCH',
      headers: {
        'content-type': 'application/json'
      },
      body: JSON.stringify({ completed: !completed })
    })
  }

  return (
    <div className="container">
      <div className='appContainer'>
        <h1>TODO LIST</h1>
        <div className='input'>
          <input className="inputField" value={text} onChange={(e) => setText(e.target.value)} />
          <button className='add' onClick={addTodo}>Add</button>
        </div>

        {error && <p style={{ color: 'red', fontWeight:'900', fontSize:'18px', textShadow:'0 0 2px black'}}>{error}</p>}

        <ul className='listParent'>
          {
            todos.map((todo) => (
              <li key={todo.id} className='list'>
                <input type={'checkbox'} checked={todo.completed} onChange={() => changeTodo(todo)} />
                <span className='title' style={{color: todo.completed? 'green' : 'red'}}>{todo.title}</span>
                <button className='remove' onClick={() => removeTodo(todo.id)}>X</button>
              </li>
            ))
          }
        </ul>
      </div>
    </div>
  )
}

export default App
