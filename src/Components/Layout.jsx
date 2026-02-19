import { Link } from "react-router-dom";
import NotificationBell from "../notifications/NotificationBell";
import { useUIStore } from "../App/store";
export default function Layout({ children }) {
  const { isDarkMode, toggleTheme } = useUIStore();
  return (
    <div className={isDarkMode ? "dark" : " "}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-black dark:text-white p-4">
        <nav className="flex justify-between mb-4">
          <div>
            <Link to="/"> Dashboard</Link> | <Link to="/profile">Profile</Link>{" "}
            | <Link to="/settings">Settings</Link>
          </div>
          <div className="flex gap-4">
            <button onClick={toggleTheme}>Toggle Theme</button>
            <NotificationBell />
          </div>
        </nav>
        {children}
      </div>
    </div>
  );
}
