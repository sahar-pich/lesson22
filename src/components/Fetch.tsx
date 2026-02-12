import { useEffect } from 'react';

const Fetch = () => {

    const fetchUsers = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const data = await response.json();
            console.log(data);
        }
        catch (err) {
            console.log(err)
        }
    }

    useEffect(() => {
        fetchUsers()
    }, [])

    return (
        <>
        </>
    )
}

export default Fetch;