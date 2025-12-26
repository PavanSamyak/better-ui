import { Link } from "@tanstack/react-router";

const links = [
  { id: "1", label: "Home", path: "/" },
  { id: "3", label: "Home", path: "/" },
  { id: "4", label: "Home", path: "/" },
  { id: "2", label: "Home", path: "/" },
];

export default function Header() {
  return (
    <div className="flex h-20 backdrop-blur-md items-center justify-center border-b border-separator">
      <div className="h-full w-full flex items-center justify-between">
        <div
          id="logo"
          className="flex items-center border-l border-r border-separator h-full w-62 px-6 title"
        >
          Better UI
        </div>
        <nav className="h-full flex">
          {links.map((link) => (
            <Link
              className="flex items-center border-l border-r border-separator h-full px-6"
              key={link.id}
              to={link.path}
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  );
}
