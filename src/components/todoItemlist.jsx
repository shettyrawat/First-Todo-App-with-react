import { useContext } from "react";
import Duoitems from "./deleteItem";
import { TodoContext } from "../context/todoAppContext";

function TodoItemList() {
const {todoItems} = useContext(TodoContext);
    return (<>
   
        {todoItems.map((yoyo) => (
            <Duoitems
          key={yoyo.firstitem}
          firstitem={yoyo.firstitem}
          date={yoyo.date}
       
            >
            </Duoitems>
        ))}
    

    </>);
   
}
export default TodoItemList;
