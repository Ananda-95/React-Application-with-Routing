import { Link } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "../features/authSlice";

export default function Navbar() {
    const isAuth = useSelector((state) => state.auth.isAuthenticated);
    const dispatch = useDispatch();

    if (!isAuth) return null; 

    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
            <div className="container">
                <Link className="navbar-brand" to="/">React Application</Link>

                <button className="navbar-toggler" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div id="navbarNav" className="collapse navbar-collapse">
                    <ul className="navbar-nav ms-auto">

                        <li className="nav-item">
                            <Link className="nav-link" to="/">Home</Link>
                        </li>

                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle" data-bs-toggle="dropdown" to="#">
                                Forms
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/forms/form-a">BS Simple form</Link></li>
                                <li><Link className="dropdown-item" to="/forms/form-b">Form B</Link></li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle" data-bs-toggle="dropdown" to="#">
                                Table
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/table/table-a">Table A</Link></li>
                                <li><Link className="dropdown-item" to="/table/table-b">Table B</Link></li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle" data-bs-toggle="dropdown" to="#">
                                Pages
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/pages/page-a">Page A</Link></li>
                                <li><Link className="dropdown-item" to="/pages/page-b">Page B</Link></li>
                            </ul>
                        </li>

                        <li className="nav-item dropdown">
                            <Link className="nav-link dropdown-toggle" data-bs-toggle="dropdown" to="#">
                                Other
                            </Link>
                            <ul className="dropdown-menu">
                                <li><Link className="dropdown-item" to="/other/other-a">Other A</Link></li>
                                <li><Link className="dropdown-item" to="/other/other-b">Other B</Link></li>
                            </ul>
                        </li>

                        <li className="nav-item">
                            <button className="btn btn-danger btn-sm ms-3" onClick={() => dispatch(logout())}>
                                Logout
                            </button>
                        </li>

                    </ul>
                </div>
            </div>
        </nav>
    );
}
