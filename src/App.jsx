
import Todoapp from "./components/header"
import Addtodo from "./components/addtodo"
import TodoItemList from "./components/todoItemlist"
import Empty from "./components/emptylist"
import TodoItemContextProvider from "./context/todoAppContext"
import './app.css'

function App() {

  return(
    <TodoItemContextProvider>
    <center>
 <div className="bigcontainer">  
 <Todoapp />
<Addtodo />
<div className="item-container">
<TodoItemList />
</div>
<Empty />
   </div> 
    </center>
  </TodoItemContextProvider>
  
)}

export default App
