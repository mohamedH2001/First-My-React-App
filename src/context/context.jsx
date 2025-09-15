import React, { useEffect } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Context( { children } ) {


    const navT = useNavigate()

    useEffect( () => {
        if ( !( "user" in localStorage ) ) {
            navT( "/login" )
        }
    }, [] )


    return (
        <>
            { children }
        </>
    )

}
