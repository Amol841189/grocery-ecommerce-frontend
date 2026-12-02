
import { useNavigate } from "react-router-dom";
import { ShoppingBasket, ShieldCheck, ArrowRight } from "lucide-react";
import "./WelcomePage.css";

const WelcomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-page">
            <nav className="welcome-navbar">
                <div className="welcome-logo">
                    <ShoppingBasket size={30} />
                    <span>Ecommerce App</span>
                </div>
                <span className="welcome-tagline">
                    Fresh groceries, delivered with care.
                </span>
            </nav>

        
<main className="welcome-content">
    <section className="welcome-left">
        <span className="welcome-badge">
            WELCOME TO ECOMMERCE APP
        </span>

        <h1>
           Your Everyday Essentials,
            <span> Just a Click Away.</span>
        </h1>

        <p>
            From biscuits and cold drinks to snacks, groceries
            and daily essentials — shop all your favourites
            in one place.
        </p>
    </section>

    <section className="welcome-right">
        <div className="login-card customer-card">
            <div className="login-icon customer-icon">
                <ShoppingBasket size={30} />
            </div>

            <h2>Customer Login</h2>
            <p>
                Shop your favourite biscuits, cold drinks,
                snacks and groceries. Enjoy great deals and
                get everyday essentials delivered to your door.
            </p>

            <button onClick={() => navigate("/login")}>
                Continue as Customer
                <ArrowRight size={18} />
            </button>
        </div>

        <div className="login-card admin-card">
            <div className="login-icon admin-icon">
                <ShieldCheck size={30} />
            </div>

            <h2>Admin Login</h2>
            <p>
                Manage products, categories, brands and
                customer orders. Track inventory and keep
                your FreshBasket store running smoothly.
            </p>

            <button onClick={() => navigate("/admin/login")}>
                Continue as Admin
                <ArrowRight size={18} />
            </button>
        </div>
    </section>
</main>

<footer className="welcome-footer">
    © {new Date().getFullYear()} FreshBasket. All rights reserved.
</footer>

        </div>
    );
};

export default WelcomePage;
