import { useEffect, useRef, useState } from 'react'
import './userItem.css'

export function UserItem({ user, setUsers }) {
    const [isRenaming, setIsRenaming] = useState(false)
    const nameInput = useRef(null)

    const keyDownHandler = (e) => {
        console.log(e.key)
        if (e.key === 'Enter') {
            saveNewName()
        } else if (e.key === 'Escape') {
            setIsRenaming(false)
        }
    }

    const saveNewName = () => {
        setUsers(prevUsers => (
            prevUsers.map(prevUser => (
                prevUser.id === user.id ? 
                    {...prevUser, name: nameInput.current.value} : prevUser
            ))
        ))
        setIsRenaming(false)
    }

    return (
        <li className='user-item'>
            {isRenaming ?
            <>
                <input ref={nameInput} className='rename-input' type="text" defaultValue={user.name} onKeyDown={keyDownHandler} autoFocus /> 
                <button onClick={saveNewName} className='save-button'>save</button>
            </> : 
            <>
                <span>
                    {user.name}
                </span>
                <button onClick={() => setIsRenaming(true)} className='rename-button'>rename</button>
            </>}
        </li>
    )
}