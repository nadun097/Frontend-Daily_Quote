import React from "react";
import { Link } from "react-router-dom";
import { useAuthContext } from "@asgardeo/auth-react";

const Navbar = () => {
  const { state, signIn, signOut } = useAuthContext();

  const handleLogin = () => {
    signIn();
  };

  const handleLogout = () => {
    signOut();
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          Daily Quote App
        </Link>
        <div className="nav-menu">
          <Link to="/" className="nav-link">
            Home
          </Link>
          {state.isAuthenticated && (
            <Link to="/admin" className="nav-link">
              Admin
            </Link>
          )}
          <div className="nav-auth">
            {state.isAuthenticated ? (
              <>
                <span className="user-name">
                  {state.username || state.email || "User"}
                </span>
                <button onClick={handleLogout} className="btn btn-secondary">
                  Logout
                </button>
              </>
            ) : (
              <button onClick={handleLogin} className="btn btn-primary">
                Login / Register
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
