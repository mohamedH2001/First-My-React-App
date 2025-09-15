import React from 'react'
import { Outlet } from 'react-router-dom'
import Navbar from '../NavBar/Navbar'
import Context from '../../context/context'

function Home() {
    return (
        <>
            <Context>
                <Navbar />
                <Outlet />
            </Context>
        </>
    )
}

export default Home
