import './userList.css'
import {UserItem} from './userItem'
import { useState, useEffect } from 'react'

const usersList = [
    { id: 1, name: 'Alice' },
    { id: 2, name: 'Bob' },
    { id: 3, name: 'Charlie' },
    { id: 4, name: 'Dave' },
    { id: 5, name: 'Eve' },
]

export function UserList() {
    const [users, setUsers] = useState([])

    useEffect(() => {
        setUsers(usersList)
    }, [])

    return (
        <ul className='user-list'>
            {users.map((user) => (
                <UserItem key={user.id} user={user} setUsers={setUsers} />
            ))}
        </ul>
    )
}