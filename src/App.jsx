import { useState } from "react";
import "./App.scss";

/*
function inputField() {

  const AddLabel = ({onAddLabel})=>{
    const [inputValue, setInputValue] = useState('');
    const handleInputChange = (event) => {
      setInputValue(e.target.value);
    };
    const handleInputChange = (event) => {

    }
  };

  return (
    <input toDoLabel="myInput"/>
  )
}

function itemList(){
  
  return(
  <input type="checkbox" name="MarkAsDone" />
  )
}

*/

function App() {
  const [inputValue, setInputValue] = useState("");
  const [toDos, setToDos] = useState([]);

  function handleInputChange(event) {
    console.log(event.target.value);
    setInputValue(event.target.value);
  }

  function handleAddToDo() {
    const toDo = {
      id: Math.random(),
      label: inputValue,
      state: false,
    };
    setToDos([...toDos, toDo]);
    console.log(toDos);
  }

  function handleCheckedToDo(id) {
    const updatedToDos = toDos.map((itemList) => {
      console.log(itemList, id);
      if (itemList.id === id) {
        itemList.state = !itemList.state;
      }
      return itemList;
    });
    setToDos(updatedToDos);
  }

  function handleDeleteToDos(id) {
    setToDos(toDos.filter((item) => item.id !== id));
  }

  return (
    <>
      <div className="inputfield">
        <input onChange={handleInputChange} type="text" />
        <button onClick={handleAddToDo}>ADD</button>
      </div>

      <div className="todoList">
        {toDos.map((itemList) => {
          return (
            <div key={itemList.id} className="todoList__item">
              <input
                type="checkbox"
                onChange={() => handleCheckedToDo(itemList.id)}
                checked={itemList.state}
                name="checkTodo"
                id="x"
              />
              <p>{itemList.label}</p>
              <button onClick={() => handleDeleteToDos(itemList.id)}>
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </>
  );
}

export default App;
