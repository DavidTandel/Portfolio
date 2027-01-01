import { NavLink } from "react-router-dom";
import {
  Home,
  User,
  BriefcaseBusiness,
  Code2,
  GraduationCap,
  Mail,
  X,
  Sparkles,
  Terminal,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const navigation = [
  { name: "Home", path: "/", icon: Home },
  { name: "About Me", path: "/about", icon: User },
  { name: "Experience", path: "/experience", icon: BriefcaseBusiness },
  { name: "Projects", path: "/projects", icon: Code2 },
  { name: "Education", path: "/education", icon: GraduationCap },
  { name: "Contact", path: "/contact", icon: Mail },
  { name: "Beyond the Code", path: "/activities", icon: Sparkles },
];

export default function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && <div className="sidebar-overlay" onClick={onClose} />}

      <aside className={`sidebar ${isOpen ? "sidebar-open" : ""}`}>
        <div className="sidebar-brand">
          <div className="brand-icon">
            <Terminal size={22} />
          </div>
          <span>David Tandel
          </span>
          <button className="sidebar-close" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="sidebar-label">MENU</div>

        <nav className="sidebar-nav">
          {navigation.map((item) => {
            const Icon = item.icon;

            return (
              <NavLink
                key={item.name}
                to={item.path}
                end={item.path === "/"}
                onClick={onClose}
                className={({ isActive }) =>
                  `nav-link ${isActive ? "active" : ""}`
                }
              >
                <Icon size={19} />
                <span>{item.name}</span>
              </NavLink>
            );
          })}
        </nav>

        <div className="sidebar-footer">
          <div className="availability-dot" />
          <span>Available for opportunities</span>
        </div>
      </aside>
    </>
  );
}
