  import { MdOutlineAddBox } from "react-icons/md";
  import { useRef } from "react";

  const AddTodo = ({ onNewItem}) => {

    const todoNameele = useRef(0);
    const todoDateele = useRef(0);
    

    const handleAddbutton = (event) => {
      event.preventDefault();
      const todoName = todoNameele.current.value;
      const todoDate = todoDateele.current.value;
      todoNameele.current.value = "";
      todoDateele.current.value = "";
      onNewItem(todoName, todoDate)
    }

    return (
      <div className="w-full">
        <form onSubmit={handleAddbutton} className="flex justify-between">
          <div>
            <input type="text" ref={todoNameele} className="ml-7 w-3xl p-2 rounded-4xl bg-slate-800 text-white mb-2 border-none outline-none" placeholder="Enter your todo" />
          </div>
          <div>
            <input type="Date" ref={todoDateele} className="bg-slate-800 p-2 rounded-4xl text-gray-500 w-60 mb-2 border-none outline-none"/>
          </div>
          <div>
            <button className="mr-7 bg-green-800 p-2 w-36 rounded-4xl mb-3" type="submit">
              <MdOutlineAddBox className="inline text-xl mr-1 mb-1"/>
            </button>
          </div>
    
        </form>
      </div>
    )
  }

  export default AddTodo;