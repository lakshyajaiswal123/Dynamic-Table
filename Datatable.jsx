import React, { useState } from 'react'

export default function Datatable() {

    const [users,setUsers] =useState([
        {name: "Virat Kohli", email:"virat@gmail.com", role:"Batter" ,registrationDate:" 29 oct, 2025 ", transactions:"42", totalEarnedPoints:"124", activePoints: "42"} ,
        { name: "Mitchell Starc", email:"Starc@gmail.com", role:"Bowler",registrationDate:" 30 oct, 2025 ", transactions:"46", totalEarnedPoints:"124", activePoints: "45"}
    ]);

    const[newUser, SetNewUser] =useState({
        name:"",
        email:"",
        role:"",
        registrationDate:"",
        transactions:"",
        totalEarnedPoints:"",
        activePoints: ""
});

const handleChange=(e)=>{
    SetNewUser({...newUser,[e.target.name]: e.target.value});

};

 const addUser=()=>{
    if(!newUser.name || !newUser.email || !newUser.role || !newUser.registrationDate || !newUser.transactions || !newUser.totalEarnedPoints || !newUser.activePoints ){
        alert("All fields are required!");
        return;
    }

    setUsers([...users,newUser]);
     //Reset Form
    SetNewUser({name:"",email:"",role:"",registrationDate:"",transactions:"",totalEarnedPoints:"",activePoints:""});
 };
  return (
    <div className='m-[30px] justify-center items-center text-center '>
        <h2 className='justify-center items-center text-4xl font-bold underline mb-4 '>User Table</h2>

    {/* ----ADD-USER FORM------- */}

    <div className="flex flex-wrap items-center text-sm gap-4 mb-6  justify-center">

    <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="text"
     name="name"
     placeholder="Enter Name"
     value={newUser.name}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

     <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="email"
     name="email"
     placeholder="Enter Email"
     value={newUser.email}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

      <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="text"
     name="role"
     placeholder="Enter Role"
     value={newUser.role}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

     <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="text"
     name="registrationDate"
     placeholder="Enter registrationDate"
     value={newUser.registrationDate}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

     <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="text"
     name="transactions"
     placeholder="Enter transactions"
     value={newUser.transactions}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

     <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="text"
     name="totalEarnedPoints"
     placeholder="Enter totalEarnedPoints"
     value={newUser.totalEarnedPoints}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

     <input className='border border-gray-400 rounded-lg p-2 w-60'
     type="text"
     name="activePoints"
     placeholder="Enter activePoints"
     value={newUser.activePoints}
     onChange={handleChange}
     style={{marginRight:"10px"}}
     />

   <button className="border px-4 py-2 bg-black text-white rounded hover:bg-blue-600"
    onClick={addUser}>Add User
 
  </button>
    </div>
    {/* h-5 w-full text-1xl mt-10' border="1" cellPadding="8" */}
    

      {/* -------TABLE DISPLAY---- */}
      <div className='overflow-x-auto'>
      <table className='w-full border-collapse bg-white shadow-lg rounded-lg' >
        <thead >
            <tr style={{background:"#f0f0f0"}}>
                <th className='p-3 border' >S. No</th>
                <th className='p-3 border '>Name</th>
                <th className='p-3 border'>Email</th>
                <th className='p-3 border'>Role</th>
                <th className='p-3 border'>Registration Date</th>
                <th className='p-3 border'>Transactions</th>
                <th className='p-3 border'>Total Earned Points</th>
                <th className='p-3 border'>Active Points</th>
            </tr>
        </thead>
     
      <tbody>
        {users.map((user,index)=>(
            <tr key={index} className="hover:bg-gray-100 transition-all border-b">

                <td className="p-3 border text-center">{index + 1}</td>

                <td className="p-3 border text-center">

                  {/* ----------GREEEN-DOT------------- */}
<td className='p-3  text-center'>
  <div className='flex items-center justify-center'>
    <span className="inline-block w-3 h-3 bg-green-500 rounded-full mr-2"></span>
{user.name}
  </div>
</td>
                  </td>

                <td className="p-3 border ">{user.email}</td>
                <td className="p-3 border text-center">{user.role}</td>
                <td className="p-3 border">{user.registrationDate}</td>
                <td className="p-3 border text-center">{user.transactions}</td>
                <td className="p-3 border text-center">{user.totalEarnedPoints}</td>
                <td className="p-3 border text-center">{user.activePoints}</td>
            </tr>
        ))}
      </tbody>
       </table>
       </div>
    </div>
  )
}
