import React, { useState, useEffect } from "react";
import axios from "axios";

function App() {

  const [users,setUsers] = useState([]);
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [phone,setPhone] = useState("");
  const [editId,setEditId] = useState(null);   // ✅ missing state added

  useEffect(()=>{
    fetchUsers();
  },[])

  const fetchUsers = async ()=>{
    const res = await axios.get("http://127.0.0.1:8000/users");
    setUsers(res.data);
  }

  const editUser = (user)=>{
    setEditId(user.id);
    setName(user.name);
    setEmail(user.email);
    setPhone(user.phone);
  }

  const addUser = async ()=>{

    if(editId){   // ✅ UPDATE USER
      await axios.put(`http://127.0.0.1:8000/users/${editId}`,{
        name,email,phone
      });
      setEditId(null);
    }else{       // ✅ ADD USER
      await axios.post("http://127.0.0.1:8000/users",{
        name,email,phone
      });
    }

    setName("");
    setEmail("");
    setPhone("");

    fetchUsers();
  }

  const deleteUser = async (id)=>{
    await axios.delete(`http://127.0.0.1:8000/users/${id}`);
    fetchUsers();
  }

  return (
    <div style={{padding:20}}>

      <h2>User CRUD</h2>

      <input
        placeholder="Name"
        value={name}
        onChange={(e)=>setName(e.target.value)}
      />

      <input
        placeholder="Email"
        value={email}
        onChange={(e)=>setEmail(e.target.value)}
      />

      <input
        placeholder="Phone"
        value={phone}
        onChange={(e)=>setPhone(e.target.value)}
      />

      <button onClick={addUser}>
        {editId ? "Update User" : "Add User"}
      </button>

      <table border="1" cellPadding="10">

        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>

          {users.map((u)=>(
            <tr key={u.id}>

              <td>{u.id}</td>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td>{u.phone}</td>

              <td>
                <button onClick={()=>editUser(u)}>
                  Edit
                </button>

                <button onClick={()=>deleteUser(u.id)}>
                  Delete
                </button>
              </td>

            </tr>
          ))}

        </tbody>

      </table>

    </div>
  );
}

export default App;