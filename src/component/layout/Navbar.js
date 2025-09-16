import { useContext } from "react"
import { AuthContext } from "../../RouterPage"
import { Link } from "react-router-dom";

export default function Navbar() {
    let {auth,setAuth} = useContext(AuthContext);
    console.log("auth ",Object.keys(auth).length)
    function handleLogout(){
        setAuth({})
    }

    return (
        <nav class="navbar navbar-expand-sm navbar-dark bg-dark">
            <div class="container-fluid">
                <Link class="navbar-brand" href="/">Logo</Link>
                <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mynavbar">
                    <span class="navbar-toggler-icon"></span>
                </button>
                <div class="collapse navbar-collapse" id="mynavbar">
                    <ul class="navbar-nav mx-auto">
                        <li class="nav-item">
                            <Link class="nav-link" to="/users">users</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/posts">Posts</Link>
                        </li>
                        <li class="nav-item">
                            <Link class="nav-link" to="/">About</Link>
                        </li>
                    </ul>
                    <form class="d-flex">
                        {Object.keys(auth).length == 0?<>
                         <Link className="btn btn-outline-primary" >Register</Link>
                        <Link href="/signin" class="btn btn-primary ms-2" type="button">Sign in</Link>
                        </>:<>
                         <Link className="btn btn-outline-primary" >{auth.email}</Link>
                        <Link  class="btn btn-primary ms-2" type="button" onClick={handleLogout}>Logout</Link></>}
                       
                    </form>
                </div>
            </div>
        </nav>
    )
}