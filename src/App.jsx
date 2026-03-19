import { useState } from "react";
import Navebar from "./components/Navebar";
import UserForm from "./components/UserForm";
import UserCard from "./components/UserCard";

function App() {
  const [toggle, setToggle] = useState(false)
  const [array, setArray] = useState([])
  const [editingIndex, setEditingIndex] = useState(null);

  const handleDelete = (index) => {
    setArray((prev) => prev.filter((_, i) => i !== index));
  };

  const handleEdit = (index) => {
    setEditingIndex(index);
    setToggle(true); 
  };

  return (
    <div className="min-h-screen bg-fuchsia-200 px-10">
      
      {/* Navbar */}
      <Navebar setToggle={setToggle} toggle={toggle} />

      {
        toggle ? 
        <UserForm 
          setToggle={setToggle} 
          setArray={setArray}  
          editingIndex={editingIndex} 
          array={array} 
          setEditingIndex={setEditingIndex}
        /> : 
        <UserCard 
          array={array} 
          handleDelete={handleDelete} 
          handleEdit={handleEdit}
        />
      }


    </div>
  );
}

export default App;