import { navigation } from "../data/navigation";
import Button from "../ui/Button";
import Container from "../ui/Container";
import MobileMenu from "./MobileMenu";

function Navbar() {
  return (
    <nav className="relative border-b border-neutral-200 bg-white">
      <Container>
        <div className="flex h-20 items-center justify-between">
          <a
            href="/"
            className="text-xl font-semibold tracking-wide text-neutral-900"
          >
            Femdot
          </a>

          <ul className="hidden items-center gap-8 md:flex">
            {navigation.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-neutral-600 transition-colors hover:text-neutral-900"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="hidden md:block">
            <Button
              href="https://wa.me/2348029293831?text=Hi%20Femdot%20Barbers%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
              target="_blank"
              rel="noopener noreferrer"
            >
              WhatsApp
            </Button>
          </div>

          <MobileMenu />
        </div>
      </Container>
    </nav>
  );
}

export default Navbar;