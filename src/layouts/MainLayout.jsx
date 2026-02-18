import Navbar from "../components/Navbar.jsx";
import "./MainLayout.css";

function MainLayout({ children }) {
  return (
    <div className="layout">
      <Navbar />
      <main className="layout__main">
        <div className="container">{children}</div>
      </main>
    </div>
  );
}

export default MainLayout;
