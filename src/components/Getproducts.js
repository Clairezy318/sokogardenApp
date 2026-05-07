import "bootstrap/dist/css/bootstrap.min.css"; //styling UI
import {useNavigate} from "react-router-dom"; //navigation
import axios from "axios"; //backend access
import { useState,useEffect } from "react"; //for state management



const Getproducts = () => {
    // initialize the hooks
    const [products,setProducts] = useState([]); //initial state of the product is an empty array
    const [loading,setLoading] = useState("");
    const [error,setError] = useState("");

    //hooks for navigation
    const navigate = useNavigate(); //used to specify next page to display when an event is triggered


    //specify the location of our images
    const img_url ="https://learner.alwaysdata.net/static/images/"

    //function to assist in fetching the products
    const getproducts = async() =>{
        //update the status to be loading the products
        setLoading("Please wait, we are retrieving the products..");
        //handle the exception that
        try{
            const response = await axios.get("https://learner.alwaysdata.net/api/get_product_details");
            setProducts(response.data)
            // update loading to be
            setLoading("");

        } catch(error){
            setLoading("");
            setError("There was an Error!");

        }
    }; 
    // useEffect hook assist in ensuring our fuction ie getproducts fuction only runs once
    //it ensures that the function (getproducts) is only invoked or called or executed after the UI component ie Getproducts has finished loading
    //call the  getproducts function
    useEffect(() =>{
        getproducts()
    }, []); //empty arrays ensures that this function (getproducts) only runs once when the component mounts or finish loading

    return(
        <div className="row">
            <h3 className="mt-5">Available Products</h3>

            {/* bind the status messages */}
            <h5 className="text-primary">{loading}</h5>
            <h5 className="text-danger">{error}</h5>
            
            {/* map the column in this row to ensure it recreates severally to hold the products */}
            {products.map((product) => (
                 <div className="col-md-3 justify-content-center mb-4" key={product.id}>
                    {/* card for each product with equal size */}
                <div className="card shadow card-margin w-100 h-100">
                    {/* image */}
                    <img 
                    src={img_url + product.product_photo} 
                    alt={product.product_name}
                    className="product_img mt-4"/>

                    {/* card body */}
                    <div className="card-body">
                        <h5 className="mt-2">{product.product_name}</h5>
                        <p className="text-muted">{product.product_description}</p>
                        <p className="text-danger">Ksh. {product.product_cost}</p>
                        <button className="btn btn-dark mt-2 w-100" onClick={() => navigate("/makepayment", {state : {product}})}>Purchase Now</button>
                    </div>
                </div>
            </div>
            ))}
        </div>
    );
};

export default Getproducts;
