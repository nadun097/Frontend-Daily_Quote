import { useState, useEffect } from "react";
import { useAuthContext } from "@asgardeo/auth-react";
import "./Navbar.css";

function Navbar() {
  const { state, signOut, getDecodedIDToken } = useAuthContext();
  const [username, setUsername] = useState("");

  useEffect(() => {
    if (state.isAuthenticated) {
      getDecodedIDToken()
        .then((token) => {
          setUsername(
            token.given_name ||
              token.name ||
              token.preferred_username ||
              token.email ||
              "User"
          );
        })
        .catch(() => setUsername("User"));
    }
  }, [state.isAuthenticated, getDecodedIDToken]);

  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <span className="navbar__brand">Daily Quotes</span>
        <div className="navbar__right">
          {state.isAuthenticated ? (
            <>
              <span className="navbar__user">Hello, {username}!</span>
              <button
                className="btn btn-outline btn--sm"
                onClick={() => signOut()}
              >
                Logout
              </button>
            </>
          ) : (
            <button
              className="btn btn-primary btn--sm"
              onClick={() => signIn()}
            >
              Login
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

export default Navbar;
