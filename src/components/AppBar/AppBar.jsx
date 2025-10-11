import React from 'react'
import Navigation from '../Navigation/Navigation'
import UserMenu from '../UserMenu/UserMenu'
import { useSelector } from 'react-redux'
import { selectIsLoggedIn } from '../../redux/auth/selectors'
const AppBar = () => {
    const isLoggedIn = useSelector(selectIsLoggedIn);
    return (
        <div>
            <h1>Phonebook</h1>
            <Navigation />
            {isLoggedIn && <UserMenu />}
        </div>
    )
}

export default AppBar
