import {useState, useEffect} from 'react';
import { useCookies } from "react-cookie";
    
const useFetch = (url) => {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [token, setToken] = useCookies(['authToken']);
    const apiBaseUrl = 'http://127.0.0.1:8000';

    useEffect(() => {
        const fetchData = async () => {
            try {
                await new Promise(resolve => setTimeout(resolve, 500)); // simulate network delay
                const response = await fetch(`${apiBaseUrl}${url}`,
                { method: 'get',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Token ${token.authToken}`,
                    },
                 }
                );
                if (!response.ok) {
                    throw new Error(`HTTP error! status: ${response.status}`);
                }
                const result = await response.json();
                setData(result);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchData();
    }, [url]);

    return { data, loading, error };
};

export default useFetch;