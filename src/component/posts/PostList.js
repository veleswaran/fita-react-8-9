import axios from "axios"
import { useEffect, useState } from "react"

export default function Postlist(){
    let [posts,setPosts] = useState([])
    useEffect(()=>{
        async function getPosts(){
            let res = await axios.get("https://dummyapi-wine.vercel.app/posts")
            setPosts(res.data)
        }
        getPosts()
    },[])
    return(
        <div className="container mt-4">
            <h1>Posts </h1>
            <table className="table table-dark">
                <thead>
                    <tr>
                        <th>Username</th>
                        <th>content</th>
                        <th>Image</th>
                    </tr>
                </thead>
                <tbody>
                    {posts.map((val)=>
                    <tr>
                        <td>{val.username}</td>
                        <td>{val.content}</td>
                        <td><img src={val.image} alt="post image" width={100}/></td>
                    </tr>)}
                </tbody>
            </table>
        </div>
    )
}