import { useState } from "react"
import axios from 'axios'
import { useNavigate } from "react-router-dom"

export default function User() {
    // let [email, setEmail] = useState("")
    // let [password,setPassword] = useState("")
    let rout = useNavigate()

    let [user, setUser] = useState({})
    let [users, setUsers] = useState([])
    function handleChange(e) {
        setUser({ ...user, [e.target.id]: e.target.value })
    }
    async function handleSubmit(e) {
        e.preventDefault()
        console.log(user)
        let res = await axios.post("https://dummyapi-wine.vercel.app/users",user);
        console.log(res)
        if(res.status ===201){
            rout("/users")
        }
    }
    return (<>
        <form onSubmit={handleSubmit}>
            <div class="mb-3 mt-3">
                <label for="name" class="form-label">Name:</label>
                <input type="text" class="form-control" id="name" placeholder="Enter Name" name="name" onChange={handleChange} />
            </div>
             <div class="mb-3 mt-3">
                <label for="email" class="form-label">Email:</label>
                <input type="email" class="form-control" id="email" placeholder="Enter email" name="email" onChange={handleChange} />
            </div>
             <div class="mb-3 mt-3">
                <label for="phone" class="form-label">Phone:</label>
                <input type="tel" class="form-control" id="phone" placeholder="Enter phone" name="phone" onChange={handleChange} />
            </div>
            <div class="mb-3">
                <label for="age" class="form-label">Age:</label>
                <input type="number" class="form-control" id="age" placeholder="Enter Age" name="age"
                    onChange={handleChange} value={user.pwd}/>
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
        

    </>
    )
}