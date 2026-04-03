import React, { createContext } from 'react'
import { useState } from 'react';

export const todocontext = createContext(null);
const Wrapper = (props) => {
    // console.log(props); // below given is universal data which is accessible to all the components which are wrapped inside this Wrapper component and we can access this data using useContext hook in any of the child component of this Wrapper component
      const [todos, settodos] = useState([
          {id: 1, title: 'todo1', iscompleted: false}
    
        ]);
  
 return (
 <todocontext.Provider value={[todos, settodos]}>
    {props.children}
    </todocontext.Provider>
);
  
}

export default Wrapper