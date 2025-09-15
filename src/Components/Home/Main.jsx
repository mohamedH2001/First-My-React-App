import React, { useEffect, useState } from "react";
import useGetdata from "../../Hook/useGetdata";
import { BarLoader } from "react-spinners";
import { Link } from "react-router-dom";
import Product from '../products/product';
import MainMap from "../map/mainMap";

function Main() {
    const [page, setPage] = useState( 0 );

    const limit = 20;

    const { data, isLoading } = useGetdata( { page, limit } );

    const [pagesNumber, setPagesNumber] = useState( 0 );

    useEffect( () => {
        setPagesNumber( Math.ceil( data?.total / limit ) );
    }, [data] );

    // console.log( data );

    const goto = ( i ) => {
        setPage( i );
    };

    function Example( { length } ) {
        return (
            <>
                { Array.from( { length }, ( _, i ) => (
                    <div
                        key={ i }
                        onClick={ () => goto( i ) }
                        className={ `${ i === data?.skip / limit ? "here" : ""
                            } px-3 py-1 rounded border hover:bg-orange-300 hover:text-white cursor-pointer ` }
                    >
                        { i + 1 }
                    </div>
                ) ) }
            </>
        );
    }

    return (
        <>
            <section className="">
                <div className="container mx-auto">
                    <div className="flex pt-28 justify-center gap-3">
                        <Example length={ pagesNumber } />
                    </div>
                    { !isLoading ? (
                        <MainMap ar={ data?.products } />
                    ) : (
                        <div className="flex justify-center items-center">
                            <BarLoader />
                        </div>
                    ) }
                    <div className="flex pb-7 justify-center gap-3">
                        <Example length={ pagesNumber } />
                    </div>
                </div>
            </section>
        </>
    );
}

export default Main;
