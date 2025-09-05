import { useState } from "react"

interface Todo {
    task: string;
    completed: boolean;
}

const Todo = () => {

  const [todos, setTodos] = useState<Todo[]>([]);
  const [todo, setTodo] = useState<Todo>({
    task: '',
    completed: false,
  });

  const submitTask = (e: React.FormEvent) => {
    e.preventDefault();
    setTodos([...todos, todo]);
    setTodo({
        task: '',
        completed: false
    })
  }

  /*const removeItem = (index: number) => {
    setTodos(todos.filter(i => i != todos[index]))

  }*/

    const changeStatus = (index: number) => {
        setTodos(todos.map((todo, i) => (
            i === index ? {...todo, completed: true} : todo
        )))

    }



  return (
    <div>
        <h2>Todo List</h2>

        {todos.map((td, index) => (
            <ul>
             {td.completed ? <></> : <li key={index}>{td.task}
                <button onClick={() => changeStatus(index)}>Completed</button>
             </li>
             }   
                
                {/* <button onClick={() => removeItem(index)}>Remove</button> */}
            </ul>
            
        ))}
        
        <form onSubmit={e => submitTask(e)}>
            <label>
                Task:
                <input type="text" placeholder="Enter Task" value={todo.task} onChange={e => setTodo({...todo, task: e.target.value})} />
            </label>
            <button type="submit">Upload Task</button>
        </form>
    </div>
  )
}

export default Todo