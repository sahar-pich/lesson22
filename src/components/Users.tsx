import { useState, useEffect } from 'react';

type User = {
    id: number,
    name: string,
    email: string
}

const Users = () => {
    const [users, setUsers] = useState<User[]>([])

    const fetchUsers = async () => {
        try {
            const response = await fetch('https://jsonplaceholder.typicode.com/users')
            const data = await response.json();
            setUsers(data);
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
            <h2>Users API</h2>
            <div id="users">
                {users.map((user) =>
                    <div key={user.id} className="user">
                        <p>{user.name}</p>
                        <p>{user.email}</p>
                    </div>)}
            </div>
        </>
    )
}

export default Users