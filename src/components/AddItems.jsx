import { MdDelete } from "react-icons/md";  

const AddItems = ({ todoName, todoDate, ondeleteClick }) => {
  
  return (
    <div className="container">
      <div className="flex justify-between">
        <div className="ml-7 w-3xl p-2 rounded-4xl m-3" placeholder="Enter your todo">
          {todoName}
        </div>
        <div className="p-2 rounded-4xl m-3 w-60">
          {todoDate}
        </div>
        <div className="mr-7 p-2 w-36 rounded-4xl m-3 bg-red-900">
          <button type="button" onClick={() => ondeleteClick(todoName)}>
            <MdDelete className="inline text-xl mr-1 mb-1"/>
          </button>
        </div>
      </div>
    </div>
  )
}

export default AddItems;