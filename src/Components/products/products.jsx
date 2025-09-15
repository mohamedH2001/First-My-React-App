import React, { useEffect, useState } from "react";
import useGetdata, { useSearchData } from "../../Hook/useGetdata";
import { BarLoader } from "react-spinners";
import { Link } from "react-router-dom";

function Products() {
    const [page, setPage] = useState( 0 );

    const limit = 20;

    // eslint-disable-next-line no-unused-vars
    const { data, isLoading } = useGetdata( { page, limit } );

    // eslint-disable-next-line no-unused-vars
    const [pagesNumber, setPagesNumber] = useState( 0 );

    useEffect( () => {
        setPagesNumber( Math.ceil( data?.total / limit ) );
    }, [data] );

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

    const [valueInput, setValueInput] = useState( "" );

    const useSearch = useSearchData();

    const getSearch = () => {
        useSearch.mutate( valueInput );
    }


    return (
        <>
            <section className="">
                <div className="container mx-auto">
                    {/* <div className="flex pt-6 justify-center gap-3">
                        <Example length={ pagesNumber } />
                    </div> */}
                    <div className="">
                        <div>
                            <div className="flex justify-center items-center gap-6">
                                <input name="search" value={ valueInput } onChange={ ( e ) => setValueInput( e.target.value ) } className="FieldSearch" />
                                <button
                                    onClick={ getSearch }
                                    className="bg-orange-400 py-2 px-4 rounded-md cursor-pointer text-white hover:bg-orange-600"
                                >
                                    Search
                                </button>
                            </div>
                        </div>
                    </div>
                    { useSearch.isLoading && "" }
                    { useSearch.isPending && (
                        <div className="flex justify-center items-center">
                            <BarLoader />
                        </div>
                    ) }
                    { useSearch.isSuccess ? (
                        <section className="flex flex-wrap gap-4 justify-evenly my-16">
                            { useSearch.data.data.products.map( ( el ) => (
                                <Link
                                    to={ `/Product/${ el.id }` }
                                    key={ el.id }
                                    className="border p-5 rounded-2xl hover:bg-white"
                                >
                                    <div className="cursor-pointer ">
                                        <img src={ el.thumbnail } alt="" />
                                        <h1>{ el.title.split( " " ).slice( 0, 3 ).join( " " ) }</h1>
                                    </div>
                                    <button className="bg-orange-400 text-white px-5 mt-4 rounded cursor-pointer hover:bg-orange-600">
                                        Add cart
                                    </button>
                                </Link>
                            ) ) }
                        </section>
                    ) : "" }
                    {/* <div className="flex pb-7 justify-center gap-3">
                        <Example length={ pagesNumber } />
                    </div> */}
                </div>
            </section>
        </>
    );
}

export default Products;
