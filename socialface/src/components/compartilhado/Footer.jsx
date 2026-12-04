import { Link } from "react-router-dom";

function Footer() {
    return(
        <footer>
            <div>
                <p>Placeholder</p>
            </div>
            <Link to="/sobre" className="px-4">Sobre</Link>
        </footer>
    )
};

export default Footer;