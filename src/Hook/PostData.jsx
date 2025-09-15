import { useQuery } from '@tanstack/react-query'
import axios from 'axios'
import React from 'react'

export default function usePost() {

    return useQuery( {
        queryKey: ["Post"],
        queryFn: async () => {
            const res = await axios.get( `https://dummyjson.com/posts` );
            return ( await res ).data
        }
    } )
}
