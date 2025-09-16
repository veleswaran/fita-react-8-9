import { useContext, useState } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../../RouterPage"

export default function Login() {
    let {auth,setAuth} = useContext(AuthContext)
    let rout = useNavigate()

    let [user, setUser] = useState({})
    function handleChange(e) {
        setUser({ ...user, [e.target.id]: e.target.value })
    }
    async function handleSubmit(e) {
        e.preventDefault()
        console.log(user)
        if(user.email === "admin@gmail.com" && user.password === "admin@123"){
            console.log("sign in successfully")
            setAuth(user)
        }else{
            console.log("unsuccessfully")
        }
    }
    return (<>
        <form onSubmit={handleSubmit}>
             <div class="mb-3 mt-3">
                <label for="email" class="form-label">Email:</label>
                <input type="email" class="form-control" id="email" placeholder="Enter email" name="email" onChange={handleChange} />
            </div>
             <div class="mb-3 mt-3">
                <label for="password" class="form-label">Password:</label>
                <input type="password" class="form-control" id="password" placeholder="Enter password" name="password" onChange={handleChange} />
            </div>

            <button type="submit" class="btn btn-primary">Submit</button>
        </form>
        

    </>
    )
}