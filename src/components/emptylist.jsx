import { useContext } from "react";
import { TodoContext } from "../context/todoAppContext";

function Empty () {
    const {todoItems} = useContext(TodoContext);
    return todoItems.length === 0 && <p> Apka din subh ho</p>
        
}
export default Empty ; 