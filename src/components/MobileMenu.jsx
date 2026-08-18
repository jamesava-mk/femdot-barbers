import { useState } from "react";
import { Menu, X } from "lucide-react";
import { navigation } from "../data/navigation";
import Button from "../ui/Button";

function MobileMenu({ onClose }) {
  const [isOpen, setIsOpen] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
    if (onClose) onClose();
  };

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setIsOpen(true)}
        aria-label="Open menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="inline-flex items-center justify-center p-2 text-[var(--color-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
      >
        <Menu size={24} />
      </button>

      {isOpen && (
        <div
            id="mobile-navigation"
            className="absolute left-0 right-0 top-full w-full border-t border-neutral-200 bg-white"
        >
          <div className="flex items-center justify-between px-4 py-4">
            <span className="text-sm font-medium uppercase tracking-widest text-[var(--color-muted)]">
              Menu
            </span>
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close menu"
              className="inline-flex items-center justify-center p-2 text-[var(--color-dark)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-accent)]"
            >
              <X size={24} />
            </button>
          </div>

          <ul className="flex flex-col px-4 pb-6">
            {navigation.map((item) => (
              <li key={item.href} className="border-b border-neutral-100">
                <a
                  href={item.href}
                  onClick={handleClose}
                  className="block py-4 text-base font-medium text-[var(--color-dark)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="px-4 pb-6">
            <Button
                href="https://wa.me/2348029293831?text=Hi%20Femdot%20Barbers%2C%20I%27d%20like%20to%20know%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
                className="w-full"
                onClick={handleClose}
            >
                WhatsApp Us
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}

export default MobileMenu;