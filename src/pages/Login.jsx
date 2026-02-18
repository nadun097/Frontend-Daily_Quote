import { useAuthContext } from "@asgardeo/auth-react";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";
import "./Login.css";

function Login() {
  const { state, signIn } = useAuthContext();
  const navigate = useNavigate();

  useEffect(() => {
    if (state.isAuthenticated) {
      navigate("/", { replace: true });
    }
  }, [state.isAuthenticated, navigate]);

  return (
    <div className="login-page">
      <div className="login-card card">
        <div className="login-card__logo">
          <svg
            width="44"
            height="44"
            viewBox="0 0 44 44"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <rect width="44" height="44" rx="10" fill="#38BDF8" />
            <path
              d="M12 14h20M12 22h14M12 30h17"
              stroke="#ffffff"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
          </svg>
        </div>
        <h1 className="login-card__title">Daily Quotes</h1>
        <p className="login-card__subtitle">
          Discover and share inspiring quotes from people around you.
        </p>
        <button
          className="btn btn-secondary login-card__btn"
          onClick={() => signIn()}
          disabled={state.isLoading}
        >
          {state.isLoading ? "Redirecting..." : "Login with Asgardeo"}
        </button>
        <p className="login-card__note">
          Secured by WSO2 Asgardeo — OpenID Connect
        </p>
      </div>
    </div>
  );
}

export default Login;
