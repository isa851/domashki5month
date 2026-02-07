import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import './detail.scss';
import { useEffect, useState } from "react";
import { cartStore } from "../../store/store";

const DetailPage = () => {
    const [product, setProduct] = useState({});
    const params = useParams();
    const navigate = useNavigate();
    const addCart = cartStore(s => s.addCart);

    useEffect(() => {
        axios(`https://fakestoreapi.com/products/${params.id}`)
            .then(({ data }) => setProduct(data))
    }, [params]);
    return (
        <main>
            <section className="detail">
                <div className="row">
                    <div className="col-6">
                        <img src={product.image} alt="" className="detail-img" />
                    </div>
                    <div className="col-6">
                        <h2 className="detail-title">{product.title}</h2>
                        <p className="detail-text">{product.description}</p>
                        <p className="detail-text">{product.category}</p>
                        <p className="detail-text">${product.price}</p>

                        <div className="detail-block">
                            <button
                                onClick={() => {
                                  addCart(product)
                                }}
                            >buy</button>
                            <button onClick={() => {
                                navigate(-1)
                            }}>go back</button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

export default DetailPage;
