import React, {useContext, useEffect, useState} from 'react'
import {AuthContext} from "../context/AuthContext.jsx";
import {useNavigate} from "react-router-dom";
import instance from "../services/axiosInstance.js";

const Home = () => {
    const [products, setProducts] = useState([]);
    const {user} = useContext(AuthContext);

    const navigate = useNavigate();
    useEffect(() => {


        const fetchProducts = async () => {
            try {
                const {data} = await instance.get(`/product/all-products`);
                setProducts(data);
            } catch (e) {
                console.log(e)

            }
        }

        fetchProducts()


    }, []);


    const handleAddToCart = (number) => {
        console.log(number)

    };
    return (
        <div className="container">
            <h2 className="mb-4 text-center">All Products</h2>
            <div className="row">
                {
                    products.map((product) => (
                        <div key={product._id}>
                            <div className="card h-100">
                                {
                                    product.images?.length > 0 && (
                                        <img
                                            src={`http://localhost:2000/api/product/image/${product.images[0]}`}
                                            className="card-img-top"
                                            alt={product.name}
                                        />
                                    )
                                }
                                <div className="card-body">
                                    <p className="card-title">{product.name}</p>
                                    <p className="card-text">{product.description}</p>
                                    <p className="card-text">{product.stock}</p>
                                    <p className="card-text">{product.category}</p>
                                    <p className="card-text">{product.price}</p>
                                    {
                                        user.role === 'buyer' && (
                                            <button
                                                className="btn btn-primary mx-auto"
                                                onClick={() => handleAddToCart(product._id)}>
                                                Add to Cart
                                            </button>
                                        )
                                    }
                                </div>
                            </div>
                        </div>))
                }
            </div>
        </div>
    )
}
export default Home
