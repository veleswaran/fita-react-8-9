import { BrowserRouter, Route, Routes } from "react-router-dom";
import Section from "./Section";
import App from "./App";
import UserList from "./component/users/UserList";
import User from "./component/users/User";
import UserEdit from "./component/users/UserEdit";
import Postlist from "./component/posts/PostList";
import Layout from "./component/layout/Layout";
import Login from "./component/auth/Login";
import { createContext, useState } from "react";

export let AuthContext = createContext()
export default function RouterPage() {
    let [auth, setAuth] = useState({})
    return (
        <AuthContext.Provider value={{ auth, setAuth }}>
            <BrowserRouter>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Section />} />
                        <Route path="/user" element={<User />} />
                        <Route path="/users" element={<UserList />} />
                        <Route path="/user-edit" element={<UserEdit />} />
                        <Route path="/home" element={<App />} />
                        <Route path="/posts" element={<Postlist />} />
                        <Route path="/signin" element={<Login />} />
                    </Routes>
                </Layout>
            </BrowserRouter>
        </AuthContext.Provider>
    )
}