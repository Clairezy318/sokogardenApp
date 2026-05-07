import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";
import axios from "axios";

const Addproduct = () => {
    // initialize the hooks
    const [product_name, setProduct_name] = useState("");
    const [product_description, setProduct_description] =useState("");
    const [product_cost, setProduct_cost] = useState("");
    const [product_photo, setProduct_photo] = useState("");


    const [error,setError] =useState("");
    const [success, setSuccess] = useState("");
    const [loading, setLoading] = useState("");


    // create a function to assist in submission process
    const submit = async (e) =>{
        //prevent the default JS actions
        e.preventDefault();

        //update the status to be loading
        setLoading("Please wait...");

        // create an object to hold the data user have entered on the form
        const data = new FormData();
        data.append("product_name",product_name);
        data.append("product_description",product_description);
        data.append("product_cost", product_cost);
        data.append("product_photo", product_photo);


        //post the extracted data to backend API
        try{
            const response = await axios.post("https://learner.alwaysdata.net/api/add_product", data);

            //update the loading status
            setLoading("");

            //message to help or assist or show the activity was successful
            setSuccess(response.data.message || "Products upload successful!");
            // setSuccess(response.data.success);

            // clear the form content
            setProduct_name("");
            setProduct_description("");
            setProduct_cost("");
            setProduct_photo("");


        } catch(error) {
            setError("Failed to Add Product, please try again");
        }

    }

    





    return(
        <div className="row justify-content-center mt-3">
            <div className="col-md-6 card shadow p-2">
                <h4>Upload Product</h4>

                <form onSubmit={submit}>
                    {/* bind the status messages */}
                    <p className="text-primary">{loading}</p>
                    <p className="text-success">{success}</p>
                    <p className="text-danger">{error}</p>
                    <input
                    type="text"
                    placeholder="product name"
                    className="form-control"
                    value={product_name}
                    onChange={(e) => setProduct_name(e.target.value)}
                    required
                    />
                    <br/>
                    <textarea
                    type="text"
                    placeholder="product description..."
                    className="form-control"
                    value={product_description}
                    onChange={(e) => setProduct_description(e.target.value)}
                    required
                    >     
                    </textarea>
                    <br/>
                    <input
                    type="number"
                    placeholder="Product cost"
                    className="form-control"
                    value={product_cost}
                    onChange={(e) => setProduct_cost(e.target.value)}
                    required
                    />
                    <br/>
                    <b>Browse or upload product image</b>
                    <input
                    type="file"
                    placeholder="Product photo"
                    className="form-control"
                    accept="images/*"
                    onChange={(e) => setProduct_photo(e.target.files[0])}
                    required
                    />
                    <br/>
                    
                    <button type="submit" className="btn btn-primary">Add Product</button>


                </form>
            </div>
        </div>
    );
};

export default Addproduct;