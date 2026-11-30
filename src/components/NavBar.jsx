import { NavLink } from "react-router-dom";
<<<<<<< HEAD
import styles from "../components/css/navbar.module.css";
import { FiHome } from "react-icons/fi";
import { MdOutlineExplore } from "react-icons/md";
import { PiDeskBold } from "react-icons/pi";
import { BsFillPeopleFill } from "react-icons/bs";
import { FaStore } from "react-icons/fa";
import { RiCommunityFill } from "react-icons/ri";
=======
import { FiHome, FiCompass, FiShoppingBag, FiMap, FiMail } from "react-icons/fi";
import styles from "../css/navbar.module.css";

const NAV_LINKS = [
  { to: "/", label: "Home", icon: FiHome, end: true },
  { to: "/explore", label: "Explore", icon: FiCompass },
  { to: "/market", label: "Market", icon: FiShoppingBag },
  { to: "/journey", label: "Journey", icon: FiMap },
  { to: "/inbox", label: "Inbox", icon: FiMail }
];
>>>>>>> 342ab331daac4b68983998ef44e745426585882c

const NavBar = () => {
  return (
    <nav className={styles.navContainer} aria-label="Primary">
      {NAV_LINKS.map(({ to, label, icon: Icon, end }) => (
        <NavLink
          key={to}
          to={to}
          end={end}
          className={({ isActive }) => (isActive ? styles.active : "")}
        >
          <Icon className={styles.icon} aria-hidden="true" />
          <span className={styles.label}>{label}</span>
        </NavLink>
      ))}
    </nav>
  );
};

export default NavBar;