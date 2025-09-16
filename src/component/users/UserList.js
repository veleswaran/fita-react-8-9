import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"

export default function UserList(){
    let [users,setUsers] = useState([])
    let router = useNavigate()
     async function getUsers() {
            let res = await axios.get("https://dummyapi-wine.vercel.app/users")
            setUsers(res.data)
        }
    useEffect(()=>{
        getUsers()
    },[])

    async function handeleDelete(id){
        let res = await axios.delete(`https://dummyapi-wine.vercel.app/users/${id}`)
        getUsers()
    }

    async function handeleEdit(id){
        localStorage.setItem("userId",id)
        router("/user-edit")
    }
    return(
        <table className = "table table-dark">
            <thead>
                <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Age</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody>
                {
                    users.map((val)=>
                    <tr>
                        <td>{val.name}</td>
                        <td>{val.email}</td>
                        <td>{val.phone}</td>
                        <td>{val.age}</td>
                        <td>
                            <button onClick={()=>handeleDelete(val._id)} className="btn btn-danger">Delete</button>
                            <button onClick={()=>handeleEdit(val._id)} className="btn btn-warning ms-2">Edit</button>
                        </td>
                    </tr>)
                }
            </tbody>

        </table>
    )
}