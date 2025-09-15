import { createContext, useEffect, useState } from "react";

// eslint-disable-next-line react-refresh/only-export-components
export const Mohamed = createContext();


export default function UseMohamed( { children } ) {

    const [oneMe, setOneMe] = useState( null )

    useEffect( () => {
        if ( "user" in localStorage ) {
            setOneMe( localStorage.getItem( "user" ) );
        }
    }, [] )


    return (
        <Mohamed.Provider value={ { oneMe, setOneMe } }>
            { children }
        </Mohamed.Provider>
    )
}


