import { useState, useEffect } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function Detailsblog() {
    const [details, setDetails] = useState([])
    const { id } = useParams()
    useEffect(() => {
        axios.get("http://localhost:3000/blogs")
            .then((res) => setDetails(res.data))
            .catch((err) => console.log(err))
    }, [])
    return (
        <div className='style'>
            <h1>Bloglist</h1>
            <ul style={{ cursor: 'pointer' }}>
                {details.map((b) => {
                    return (
                        <li key={b.id}>
                            <h2>{b.heading}</h2>
                            <p>{b.description}</p>
                        </li>
                    )
                })
                }
            </ul>
        </div>
    )
}

export default Detailsblog
