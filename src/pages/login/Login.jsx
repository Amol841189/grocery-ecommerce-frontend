import { useState } from "react";
import "./Login.css";

import { saveAuth } from "../../utils/auth";
import { login } from "../../services/auth/authService";

export default function Login() {

    const [showPassword, setShowPassword] = useState(false);

    const handleLogin = async (e) => {
    e.preventDefault();

    const email = e.target.email.value;
    const password = e.target.password.value;

    try {
        const data = await login(email, password);

        // Save JWT + user information
        saveAuth(data);

        console.log("Login successful");
        alert("Login successful");

        // Go to home page
        window.location.href = "/home";

    } catch (error) {
        console.error(error);
        alert(error.message);
    }
};
    return (
        <div className="login-page">

            {/* Background */}
            <div className="mesh"></div>
            <div className="blob blob-a"></div>
            <div className="blob blob-b"></div>
            <div className="blob blob-c"></div>
            <div className="grain"></div>

            <main className="stage">

                <div className="panel">

                    {/* LEFT SIDE */}
                    <section className="showcase">

                        <div className="brand">

                            <div className="brand-mark">
                                F
                            </div>

                            <div className="brand-name">
                                Ecommerce Web App
                            </div>

                        </div>


                        <div className="showcase-copy">

                            <h1>
                                Fresh groceries,
                                <br />
                                <span>fresh moments.</span>
                            </h1>

                            <p>
                                Fresh products, everyday essentials,
                                and everything you need delivered
                                straight to your doorstep.
                            </p>


                            <div className="chip-row">

                                <span className="chip">
                                    Fresh products
                                </span>

                                <span className="chip">
                                    Fast delivery
                                </span>

                                <span className="chip">
                                    Secure shopping
                                </span>

                            </div>

                        </div>


                        <div className="showcase-foot">

                            <div className="avatars">
                                <span></span>
                                <span></span>
                                <span></span>
                            </div>

                            <small>
                                <strong>10,000+</strong>{" "}
                                shoppers trust FreshBasket
                            </small>

                        </div>

                    </section>


                    {/* RIGHT SIDE */}
                    <section className="formside">

                        <h2>
                            Welcome back
                        </h2>

                        <p className="sub">
                            New to FreshBasket?{" "}
                            <a href="/register">
                                Create an account
                            </a>
                        </p>


                        <form onSubmit={handleLogin}>

                            {/* EMAIL */}

                            <div className="field">

                                <label htmlFor="email">
                                    Email
                                </label>

                                <input
                                    id="email"
                                    name="email"
                                    type="email"
                                    placeholder="you@example.com"
                                    autoComplete="email"
                                    required
                                />

                            </div>


                            {/* PASSWORD */}

                            <div className="field">

                                <label htmlFor="password">
                                    Password
                                </label>

                                <div className="password-wrapper">

                                    <input
                                        id="password"
                                        name="password"
                                        type={
                                            showPassword
                                                ? "text"
                                                : "password"
                                        }
                                        placeholder="Enter your password"
                                        autoComplete="current-password"
                                        required
                                    />

                                    <button
                                        type="button"
                                        className="show-password"
                                        onClick={() =>
                                            setShowPassword(
                                                !showPassword
                                            )
                                        }
                                    >
                                        {showPassword
                                            ? "Hide"
                                            : "Show"}
                                    </button>

                                </div>

                            </div>


                            {/* OPTIONS */}

                            <div className="row-between">

                                <label className="remember">

                                    <input
                                        type="checkbox"
                                        name="remember"
                                    />

                                    Keep me signed in

                                </label>


                                <a href="/forgot-password">
                                    Forgot password?
                                </a>

                            </div>


                            {/* LOGIN */}

                            <button
                                type="submit"
                                className="btn-primary"
                            >
                                Sign in
                            </button>


                            {/* DIVIDER */}

                            <div className="divider">
                                or continue with
                            </div>


                            {/* SOCIAL LOGIN */}

                            <div className="oauth">

                                <button
                                    type="button"
                                    className="btn-ghost"
                                >
                                    <span className="google-icon">
                                        G
                                    </span>

                                    Google
                                </button>


                                <button
                                    type="button"
                                    className="btn-ghost"
                                >
                                    <span className="apple-icon">
                                        
                                    </span>

                                    Apple
                                </button>

                            </div>

                        </form>


                        <p className="switch">
                            Don't have an account?{" "}
                            <a href="/register">
                                Sign up free
                            </a>
                        </p>

                    </section>

                </div>

            </main>

        </div>
    );
}