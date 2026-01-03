import { createContext } from "react";
import { useReducer } from "react";
export const TodoContext= createContext(
    {todoItems:[],
    addNewItem:()=>{},
    deleteItem:()=>{}
});
const todoReduser=(currTodoItems,action)=>{
   let newTodoItem = currTodoItems;

if(action.type==="ADD_ITEM"){
  newTodoItem = [...currTodoItems,
  { firstitem : action.payload.firstitem, 
    date: action.payload.date}];
}
 else if(action.type==="DELETE_ITEM"){
  newTodoItem = currTodoItems.filter((item)=>item.firstitem !== action.payload.firstitem);

}
return newTodoItem;
};

const TodoItemContextProvider=({children})=>{
    const [todoItems, dispatchTodoItems] = useReducer( todoReduser, [])

 const addNewItem = ( firstitem, date ) =>{
  const addAction ={ 
    type : "ADD_ITEM",
    payload:{
      firstitem, date
    }
  }
  dispatchTodoItems(addAction);
}
const deleteItem =(deletetodo)=>{
const deleteAction ={ 
    type : "DELETE_ITEM",
    payload:{
      firstitem:deletetodo
    }
  }
  dispatchTodoItems(deleteAction);
};
  
    return(
<TodoContext.Provider 
  value={
    {todoItems,
    addNewItem,
    deleteItem}
  }>{children}</TodoContext.Provider>
)
}
export default TodoItemContextProvider;