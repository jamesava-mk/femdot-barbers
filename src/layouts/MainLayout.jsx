import Navbar from "../components/Navbar";
import Footer from "../components/footer";

function MainLayout({ children }) {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>{children}</main>
      <Footer />
    </div>
  );
}

export default MainLayout;