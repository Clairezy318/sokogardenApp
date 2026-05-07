import "bootstrap/dist/css/bootstrap.min.css";
import { useState } from "react";//used for state management
import axios from "axios";//used for communication with the backend api
import { useLocation } from "react-router-dom";//used to extract a given product daetails ie the product you've purchased



const Makepayment = () => {

    //extract the product details(product to be purchased)
    const {product} = useLocation().state || {};

    // hook to hold the phone number
    const [phone,setPhone] =useState("");
    const [message,setMessage] = useState("");

    // a function to assist to submit the phone number to the api
    const submit = async(e) => {
        //prevent the default JS actions
        e.preventDefault()


        // update the status of the message
        setMessage("Please wait as we process!")

        // extract the phone number from the phone
        const data = new FormData ();
        data.append("phone", phone);
        data.append("amount",product.product_cost);

        // post the data to the api
        const response = await axios.post("https://learner.alwaysdata.net/api/mpesa_payment", data);

        setMessage("Please complete the payment on your phone");
    }





    return(
        <div>
            <h1 className="p-2 text-center text-primary">LIPA NA M-PESA</h1>
            <p>Product Name : {product.product_name}</p>
            <p>Product Cost : {product.product_cost}</p>

            {/* the form where the user enters the phone number */}
            <form onSubmit={submit}>
                <input
                 type="text"
                 placeholder="Enter your phone number"
                 value={phone}
                 onChange={(e) => setPhone(e.target.value)}
                />
                <br/>
                <br/>
                <button className="btn btn-dark">Make payment</button>
            </form>
        </div>
    );
};

export default Makepayment;