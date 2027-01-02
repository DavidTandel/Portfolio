
import { Menu } from "lucide-react";
// import SearchBar from "./searchbar";

interface NavbarProps {
  onMenuClick: () => void;
}

export default function Navbar({ onMenuClick }: NavbarProps) {
  return (
    <header className="navbar">
      <button
        className="mobile-menu-button"
        onClick={onMenuClick}
        aria-label="Open navigation"
      >
        <Menu size={22} />
      </button>

      <h2 className="navbar-name">David Tandel</h2>

      {/* <SearchBar /> */}
    </header>
  );
}
