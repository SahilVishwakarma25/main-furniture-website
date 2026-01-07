import Navbar from "./Navbar";
import Footer from "./Footer";
import "../index.css"
import { Outlet } from "react-router-dom";
function Layout (){
    return(
        <div className="layout">
            <Navbar/>
            <Outlet/>
            <Footer/>
        </div>

    );
}
export default Layout;