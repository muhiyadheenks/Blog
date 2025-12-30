import { useState } from 'react'
import axios from 'axios';
import { useNavigate } from "react-router-dom";
function Createblog() {
    const [description, setDescription] = useState("");
    const [heading, setHeading] = useState("");
    const navigate = useNavigate();

    const addBlog = () => {
        const trimmedHeading = heading.trim();
        const trimmeddDescription = description.trim();
        if (!trimmedHeading || !trimmeddDescription) {
            alert("Heading and Description cannot be empty");
            return;
        }
        axios.post("http://localhost:3000/blogs", { heading: trimmedHeading, description: trimmeddDescription })
            .then(() => {
                navigate("listblog");
                setDescription("");
                setHeading("");
            }
            )
            .catch((err) => {
                console.log(err)
            })
    }
    return (
        <div className='style'>
            <input type="text"
                value={heading}
                placeholder='enter your title'
                onChange={(e) => setHeading(e.target.value)} /><br />
            <textarea
                value={description}
                placeholder='enter a blog'
                onChange={(e) => setDescription(e.target.value)}
            /><br />
            <button onClick={addBlog}>submit</button><br />
            <button onClick={() => navigate("/listblog")}>Bloglist</button>
        </div>
    )
}

export default Createblog

