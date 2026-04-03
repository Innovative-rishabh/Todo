  import React from 'react'
  import { useState } from 'react'
  
  import Create  from './components/Create'
  import  Read  from './components/Read'
  const App = () => {
    // const [todos, settodos] = useState([
    //   {id: 1, title: 'todo1', iscompleted: false}

    // ])  //now we are going to use useCcontext 

    


    return (
      <div className=' text-white  w-screen h-screen bg-zinc-700 flex p-10 gap-10 '>
     
        {/* <Create  todos={todos} settodos={settodos}/>
        <Read  todos={todos} settodos={settodos}/> */}

        <Create  />
        <Read  />
       
      </div>
    )
  }

  export default App