import React, { useContext } from 'react'
import { toast } from 'react-toastify';
import { todocontext } from '../Wrapper';
const Read = () => {
  const [todos, settodos]=useContext(todocontext)  // this will return the value of our context which we have provided in our Wrapper component and we can use it in our Read component
  
    // const todos=props.todos;
    // const settodos=props.settodos;

    const DeleteHandler = (id) => {
        // when we click on delete button we have to remove that todo from our todos array
        //iske liye hum filter method ka use karenge aur usme wo todo chhod denge jiska id match karega us todo ke id se jisko hum delete karna chahte hain
        let filteredtodos = todos.filter((todo) => {
          return todo.id !== id;  // this will return a new array with all the todos except the one which we want to delete
        })
        settodos(filteredtodos); // now we have to update our todos state with the new filteredtodos array
        toast.error("Todo Deleted!")
      }

    const renderedtodos = todos.map((todo) => {
        return(
         <li 
         className='flex p-4 bg-gray-900 rounded justify-between items-center shadow-md border border-gray-700'  
         key={todo.id}>
        <span className='text-xl font-thin'>{todo.title}</span> <button className='font-thin text-red-600' onClick={()=>DeleteHandler(todo.id)}>Delete</button>
         </li>  

        )
      })

  return (
    <div className=' w-[50%] border p-10 rounded-lg  '>
         <h1 className='mb-10 text-5xl font-thin'><span className='text-pink-400'>Pending </span>Todos</h1>
         
        <br />   
        <ol className="space-y-4 list-decimal pl-5 mt-5">{renderedtodos}</ol>

        </div>
  )
}

export default Read

//class ek reserved keyword hai react me isliye hum class ki jagah className ka use karte hain css ke liye

// higher order component (HOC) is a function that takes a component and returns a new component. It is used to add some common functionality to multiple components without repeating the same code in each component. For example, we can create a HOC that adds a loading spinner to any component while it is fetching data from an API.
//componet either takes props as componentor  or return component as output is called higher order component (HOC) in react. It is a function that takes a component and returns a new component. It is used to add some common functionality to multiple components without repeating the same code in each component. For example, we can create a HOC that adds a loading spinner to any component while it is fetching data from an API.
