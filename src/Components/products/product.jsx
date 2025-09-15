import React from "react";
import { useParams } from "react-router-dom";
import { useOneProduct } from "../../Hook/useGetdata";
import Slider from "react-slick";

function Product() {
    const { id } = useParams();

    const { data, isLoading, error } = useOneProduct( id );

    if ( isLoading ) return <p>جار التحميل...</p>;
    if ( error ) return <p>حصل خطأ: { error.message }</p>;

    console.log( data )

    const settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1
    };

    return (
        <div>
            <section className="container mx-auto flex flex-col md:flex-row">
                <img src={ data.thumbnail } alt="" />
                <div>
                    <h2 className="py-3 text-5xl"> { data.title }</h2>
                    <p className="text-xl text-slate-600">{ data.description }</p>
                    <h4 className="text-2xl">{ data.price } EGP</h4>
                </div>
            </section>
            <section className="Slider-container w-[250px] md:w-[300px] xl:w-[70vh] mx-auto">
                <Slider { ...settings }>
                    {
                        data.images.length > 1 ? data.images.map( ( img ) => (
                            <div className="mx-auto">
                                <img src={ img } className="w-[250px] md:w-[350px] xl:w-full" alt="" />
                            </div>
                        ) ) : ""
                    }
                </Slider>
            </section>
            <section className="container mx-auto">
                {
                    data.reviews.length > 1 ? data.reviews.map( ( review, indx ) => (
                        <div key={ indx } className="flex p-3 flex-col ">
                            <h2 className="text-3xl py-3">{ review.reviewerName }</h2>
                            <p>{ review.comment }</p>
                        </div>
                    ) ) : "not"
                }
            </section>
        </div>
    );
}

export default Product;
