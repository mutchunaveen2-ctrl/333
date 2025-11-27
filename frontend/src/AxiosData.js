import React, { useEffect, useState } from "react";
import axios from "axios";

const AxiosData = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        axios
            .get("http://localhost:5000/api/foods") // sample API
            .then((response) => {
                setData(response.data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message);
                setLoading(false);
            });
    }, []);

    if (loading) return <p>Loading...</p>;
    if (error) return <p>Error: {error}</p>;

    return (
        <div>
            <h2>Posts (Axios)</h2>
            <ul>
                {data.map((post) => (
                    <>
                        <li key={post.title}>{post.title}</li>
                        <img src={post.image}/>
                        <h1>{post.price}</h1>
                        <h2>{post.category}</h2>
                       
                    </>
                ))}
            </ul>
        </div>
    );
};

export default AxiosData;
