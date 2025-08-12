function ShowUser({users}){

   return (
    <ul>
       
       {/* (param) => { return expression; }   */} 
       {/* explicit return  */}
       {/* for implicit return we hava use user=>() */}
       {users.map(user=>(
        <li key={user.id}>
            {user.name}
        </li>
       ))}
      </ul>
   )
}
export default ShowUser;