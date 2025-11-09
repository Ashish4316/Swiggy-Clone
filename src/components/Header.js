import { head_logo } from "../utils/image";
import {useState} from "react";
import { Link } from "react-router-dom";
const Header = () => { 
    
    const [btn,setbtn] = useState("Login"); 

    
    return (
    <div className= "flex justify-between bg-pink-200 shadow-lg h-[150px]">
        <div className = "Logo-container flex items-center">
        <img className = "w-56 mb-2" src = {head_logo}/>
        </div>
    <div className = "flex items-center">
        <ul className = "flex p-4 m-4">
            <li className = "px-4">
                <Link to={"/"}>Home</Link>
            </li>
            <li className = "px-4">
                <Link to = {"/about"}>About us</Link>
            </li>
            <li className = "px-4">
                <Link to = {"/contactus"}>Contact Us</Link>
            </li>
            <li className = "px-4" >Cart</li>
            <button className = "btn" onClick={() => {
                (btn === "Logout")? setbtn("Login"):setbtn("Logout");
            }}>{btn}</button>
        </ul>
    </div>
    </div>
    );
}
export default Header;