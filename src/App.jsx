import Appname from "./components/Appname";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import "./index.css";
import { useState } from "react";

const App = () => {

  const[todoItems, setTodoItems] = useState([]);

  const handlenewitem = (itemName, itemDate) => {
    const newtodoitems = [...todoItems, {name: itemName, date: itemDate}]
    setTodoItems(newtodoitems)
  }
  
  const deleteitem = (todoitemName) => {
    const newTodoItems = todoItems.filter((item) => item.name !== todoitemName)
    setTodoItems(newTodoItems);
  }

  return( 
    <center className="todo-container">
      <Appname></Appname>
      <AddTodo onNewItem={handlenewitem}></AddTodo>
      <WelcomeMessage todoItems={todoItems}></WelcomeMessage>
      <TodoItems todoitem = {todoItems} ondeleteClick={deleteitem}></TodoItems>
    </center>
  )
}

export default App;

