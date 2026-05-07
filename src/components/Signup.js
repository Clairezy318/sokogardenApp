import "bootstrap/dist/css/bootstrap.min.css";
import {Link} from "react-router-dom"; //used for navigation
import axios from "axios"; //this is library that allow access to backend api
import {useState} from "react"; //it is used for state management

const Signup = () => {
    // create the hooks
    const [username,setUsername]= useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [phone, setPhone] = useState("");


    // set of hooks to assist in monitoring sign up process
    const [success, setSuccess] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState("");


    // function to assist in form submission
    const submit = async(e) =>{
        // prevent empty or default form submission
        e.preventDefault();


        // update the state to be loading
        setLoading("Please wait as we upload your data...")



        // try and catch exeption
        try {
            //put the data hooks in a variable called data 
            const data = new FormData();
            data.append("username", username);
            data.append("email", email);
            data.append("password", password);
            data.append("phone", phone);


            //the backend api is contacted to initiate connect and allow data upload to the DB. backend  api gives a response 
            //axios is a module that assist in all this process
            const response = await axios.post("https://learner.alwaysdata.net/api/signup", data);

            // after the data has been hosted setSuccess message and setLoading to empty string
            setLoading("");
            // setSuccess("Account created successfully");
            setSuccess(response.data.message);

            //set the input fields to be empty
            setUsername("");
            setEmail("");
            setPassword("");
            setPhone("");


            //catch errors
            
            
        } catch (error){
            setLoading("");
            setError(error.message)
        }

    };










    return(
        <div className="row justify-content-center mt-4">
            <div className="col-md-6 shadow card p-4">

                {/* the title of the form */}
                <h3 className="text-primary">Sign up</h3>


                {/* form */}
                <form onSubmit={submit}>
                    {/* bind the various status messages i.e success,loading,error */}
                    <h5 className="text-primary">{loading}</h5>
                    <h5 className="text-success">{success}</h5>
                    <h5 className="text-danger">{error}</h5>
                    <input
                    type="text"
                    placeholder="Enter username"
                    className="form-control"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    />
                    <br/>

                    <input
                    type="email"
                    placeholder="Enter your email"
                    className="form-control"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    />
                    <br/>

                    <input
                    type="password"
                    placeholder="Enter password"
                    className="form-control"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    />
                    <br/>

                    <input
                    type="text"
                    placeholder="enter phone number"
                    className="form-control"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                    />
                    <br/>

                    <button type="submit" className="btn btn-primary" >Sign up</button>

                </form>


                Already have an account? <Link to='/signin'>Sign In</Link>

            </div>
            
        </div>
    );
};

export default Signup;