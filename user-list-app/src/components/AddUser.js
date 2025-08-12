import { useState } from "react";
// here we are passing function from one component to other 
function AddUser({UserAdd}){
  const[name ,setName]=useState('');
  const handleSubmit=(e)=>{
    // when we submit the form there is reloading it prevent from reloading 
    e.preventDefault();
    if(!name.trim()) return;
    UserAdd(name); 
    setName('');
  }
  return(
    <form onSubmit={handleSubmit}>
    <input value={name} onChange={(e)=>{
        // here using useState by rendering we add user input
        // in react for setting values e.target.value
        setName(e.target.value);
    }} placeholder="Enter name"></input>
   <button type="submit">Submit</button>
      
    </form>
  )
}
export default AddUser;