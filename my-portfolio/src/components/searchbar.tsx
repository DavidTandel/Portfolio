
import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { Search, ArrowRight, X } from "lucide-react";

const searchItems = [
  { title: "Home", description: "Introduction and profile", path: "/" },
  { title: "About Me", description: "Skills and personal information", path: "/about" },
  { title: "Experience", description: "Professional experience", path: "/experience" },
  { title: "Projects", description: "Technical projects and development", path: "/projects" },
  { title: "Education", description: "Education and publications", path: "/education" },
  { title: "Contact", description: "Get in touch", path: "/contact" },
  { title: "Beyond the Code", description: "Extracurricular activities, theatre, leadership and interests", path: "/activities" },
];

export default function SearchBar() {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const searchRef = useRef<HTMLDivElement>(null);

  const filteredItems = searchItems.filter((item) =>
    `${item.title} ${item.description}`
      .toLowerCase()
      .includes(query.toLowerCase())
  );

  const handleNavigate = (path: string) => {
    navigate(path);
    setQuery("");
    setIsOpen(false);
  };

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        searchRef.current?.querySelector("input")?.focus();
        setIsOpen(true);
      }

      if (event.key === "Escape") {
        setIsOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div className="search-container" ref={searchRef}>
      <div className="search-box">
        <Search size={18} className="search-icon" />

        <input
          type="text"
          placeholder="Search sections..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
        />

        {query ? (
          <button
            className="search-clear"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            <X size={16} />
          </button>
        ) : (
          <kbd>Ctrl K</kbd>
        )}
      </div>

      {isOpen && (
        <div className="search-results">
          {filteredItems.length > 0 ? (
            filteredItems.map((item) => (
              <button
                key={item.path}
                className="search-result-item"
                onClick={() => handleNavigate(item.path)}
              >
                <div>
                  <strong>{item.title}</strong>
                  <small>{item.description}</small>
                </div>
                <ArrowRight size={17} />
              </button>
            ))
          ) : (
            <div className="search-empty">
              No matching sections found.
            </div>
          )}
        </div>
      )}
    </div>
  );
}
