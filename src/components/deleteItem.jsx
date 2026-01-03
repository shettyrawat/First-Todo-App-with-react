import { useContext } from "react";
import { MdDelete } from "react-icons/md";
import { TodoContext } from "../context/todoAppContext";


const Duoitems = ({ firstitem, date}) => {
  const{deleteItem }= useContext(TodoContext);
  
    return (
      <>
        <div className="container">
          <div className="row shetty-row">
            <div className="col-6">
              {firstitem}
            </div>
            <div className="col-4">
              {date}
            </div>
            <div className="col-2">
              <button type="button" className="btn btn-danger shetty-button"
              onClick={()=>deleteItem(firstitem)}>
                <MdDelete />
                </button>
            </div>
          </div>
        </div>
      </>
    );
  };
  
  export default Duoitems;
  