import "./Navbar.css";

type NavbarProps = {
  onSelect: (page: string) => void;
  activePage: string;
  toggleTheme: () => void;
  isDark: boolean;
};

const Navbar = ({ onSelect, activePage, toggleTheme, isDark }: NavbarProps) => {
  const buttons = ["Home", "Social", "VapeTube", "Brands", "Devices", "Market", "Mixology"];

  return (
    <nav className="navbar">
      {buttons.map((btn) => (
        <button
          key={btn}
          onClick={() => onSelect(btn)}
          className={activePage === btn ? "active" : ""}
        >
          {btn}
        </button>
      ))}
      <button 
      style={{ marginLeft: "auto" }} 
      onClick={toggleTheme}
      className="theme-toggle"
      >
        {isDark ? "🌞 Light" : "🌙 Dark"}
      </button>
    </nav>
  );
};

export default Navbar;
