import { Outlet } from 'react-router-dom';
import "bootstrap-icons/font/bootstrap-icons.css";
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min';
import '../../../assets/css/navfooter.css';
import Footer from './Footer';
import NavBar from './NavBar';

const LayoutPage = () => {

  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Navbar */}
        <NavBar />

      {/* Contenu principal */}
      <main className="flex-grow-1">
        {/* Le contenu de votre page ira ici */}
        <div className="container-fluid ">
            {<Outlet />}
        </div>
      </main>

      {/* Footer */}
        <Footer />
    </div>
  );
};

export default LayoutPage;