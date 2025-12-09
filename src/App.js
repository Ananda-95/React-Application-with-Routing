import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Provider } from "react-redux";
import { store } from "./app/store";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Login from "./pages/Login";
import Home from "./pages/Home";

import FormA from "./pages/forms/FormA";
import FormB from "./pages/forms/FormB";
import TableA from "./pages/tables/TableA";
import TableB from "./pages/tables/TableB";
import PageA from "./pages/pages/PageA";
import PageB from "./pages/pages/PageB";


export default function App() {
    return (
        <Provider store={store}>
            <Router>
                <Navbar />

                <div className="container mt-4">
                    <Routes>
                        <Route path="/login" element={<Login />} />

        
                        <Route
                            path="/"
                            element={
                                <ProtectedRoute>
                                    <Home />
                                </ProtectedRoute>
                            }
                        />

                        <Route path="/forms/form-a" element={<ProtectedRoute><FormA /></ProtectedRoute>} />
                        <Route path="/forms/form-b" element={<ProtectedRoute><FormB /></ProtectedRoute>} />

                        <Route path="/table/table-a" element={<ProtectedRoute><TableA /></ProtectedRoute>} />
                        <Route path="/table/table-b" element={<ProtectedRoute><TableB /></ProtectedRoute>} />

                        <Route path="/pages/page-a" element={<ProtectedRoute><PageA /></ProtectedRoute>} />
                        <Route path="/pages/page-b" element={<ProtectedRoute><PageB /></ProtectedRoute>} />

                    </Routes>
                </div>
            </Router>
        </Provider>
    );
}
