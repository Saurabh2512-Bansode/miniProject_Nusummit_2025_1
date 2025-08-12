import { useState } from "react";
import ShowUser from "./ShowUser";
import AddUser from "./AddUser";

function UserList() {
  const [users, setUsers] = useState([
    { id: 1, name: 'Saurabh' },
    { id: 2, name: 'Om' }
  ]);

  const UserAdd = (name) => {
    const newUser = { id: users.length + 1, name: name };
        setUsers([...users, newUser]);
      };

  const [search, setSearch] = useState('');

        const handleSearch = (e) => {
         setSearch(e.target.value);
  };

  const filteredUser = users.filter((user) =>
    user.name.toLowerCase().includes(search.toLowerCase())
  );

  const showFiltered = search.trim().length > 0;

  return (
    <div style={{ padding: 20 }}>
      <h1>User List</h1>

      
      <input
        value={search}
        onChange={handleSearch}
        placeholder="Search User"
        style={{ margin: "10px", padding: "5px" }}
      />

      {/* Conditionally Show Users
         like here we have use ? iteranary operator */ 
      }
         
       {showFiltered ? (
        <>
          <h3>Search Results:</h3>
          <ShowUser users={filteredUser} />
        </>
      ) : (
        <>
          <h3>All Users:</h3>
          <ShowUser users={users}/>
        </>
      )}
      
      {/* Add User Form */}
      <AddUser UserAdd={UserAdd} />
    </div>
  );
}

export default UserList;
