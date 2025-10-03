import AddItems from "./AddItems";

const todoItems = ({ todoitem, ondeleteClick }) => {
  return (
    <div className="itemscontainer">
      {todoitem.map((item) => (
        <AddItems
          key={item.name}
          todoDate={item.date}
          todoName={item.name}
          ondeleteClick={ondeleteClick}
        ></AddItems>
      ))}
    </div>
  );
};

export default todoItems;
