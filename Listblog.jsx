import React, { useEffect, useState } from 'react';

import axios from 'axios';
import { useNavigate } from 'react-router-dom';
function Listblog() {
    const [bloglist, setBloglist] = useState([])
    const navigate = useNavigate()
    useEffect(() => {
        axios.get("http://localhost:3000/blogs")
            .then((res) => setBloglist(res.data))
            .catch((err) => console.log(err))
    }, [])
    return (
        <div className='style'>
            <h1>Bloglist</h1>
            <ul>
                {bloglist.map((blog) => {
                    return (
                        <li key={blog.id}>
                            <h2 onClick={() => navigate("/detailsblog")}>{blog.heading}</h2>
                        </li>

                    )

                })
                }
            </ul>
        </div>
    )
}

export default Listblog
