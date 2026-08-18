import Container from "../ui/Container";
import { navigation } from "../data/navigation";

function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-200 bg-white">
      <Container>
        <div className="flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
          <div className="max-w-sm">
            <p className="text-xl font-semibold tracking-wide text-neutral-900">
              Femdot
            </p>

            <p className="mt-3 text-sm leading-relaxed text-neutral-500">
              A local barbershop focused on precision cuts and considered
              grooming.
            </p>
          </div>

          <ul className="flex flex-wrap gap-x-8 gap-y-3">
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
        </div>

        <div className="border-t border-neutral-200 py-6">
          <p className="text-xs text-neutral-400">
            &copy; {year} Femdot. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}

export default Footer;