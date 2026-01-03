import { useContext, useRef } from "react";
import { IoIosAddCircle } from "react-icons/io";
import styles from "./addtodo.module.css"
import { TodoContext } from "../context/todoAppContext";
function Addtodo(){
const {addNewItem} = useContext(TodoContext)
  const todoNameElement = useRef();
  const todoDateElement = useRef();

  const handelAddButtonClick =(event)=>{
  event.preventDefault();

  const todoName = todoNameElement.current.value;
  const duoDate = todoDateElement.current.value;

 todoNameElement.current.value="";
 todoDateElement.current.value="" ;
 addNewItem(todoName,duoDate);

  }

    return <div className="container ">
     <form className="row shetty-row" onSubmit={handelAddButtonClick} >
      
    <div className="col-6">

      <input type="text"
      className={styles.dabbacss}
      ref={todoNameElement}
       placeholder ='Enter Todo Here'
      
      />
    </div>
    <div className="col-4">
      <input type="date"
      className={styles.datecss}
        ref={todoDateElement}
      
      /></div>
    <div className="col-2"><button type="submit" 
    className="btn btn-success shetty-button"
    >  
     <IoIosAddCircle />
    </button>
    </div>
  </form>
  </div>
}
export default Addtodo;