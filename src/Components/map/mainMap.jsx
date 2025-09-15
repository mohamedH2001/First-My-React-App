import React from 'react'
import { Link } from 'react-router-dom'
import { useAddCartData } from '../../Hook/CartData'
import { toast, ToastContainer } from 'react-toastify';




function MainMap( { ar } ) {

    const notify = () => toast( 'added done' );


    const { mutate } = useAddCartData();


    const addCart = ( id ) => {
        mutate( id, {
            onSuccess: ( res ) => {
                console.log( "تم الإضافة:", res );
                notify();
            },
            onError: ( err ) => {
                console.error( "خطأ:", err );
            },
        } );
    };



    return (
        <>
            <ToastContainer position='top-center' theme='dark' pauseOnHover={ true } />
            <section className="flex flex-wrap gap-4 justify-evenly my-16">
                { ar.map( ( el ) => (
                    <div
                        key={ el.id }
                        className="border p-5 rounded-2xl hover:bg-white"
                    >
                        <Link to={ `/Product/${ el.id }` } className="cursor-pointer ">
                            <img src={ el.thumbnail } alt="" />
                            <h1>{ el.title.split( " " ).slice( 0, 3 ).join( " " ) }</h1>
                            <h3>{ el.price } EGP</h3>
                        </Link>
                        <button onClick={ () => addCart( el.id ) } className="bg-orange-400 text-white px-5 mt-4 rounded cursor-pointer hover:bg-orange-600">
                            Add cart
                        </button>
                    </div>
                ) ) }
            </section>
        </>
    )
}

export default MainMap
