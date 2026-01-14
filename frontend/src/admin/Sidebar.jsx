import { LayoutDashboard, Calendar, Wrench, LogOut } from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("adminToken");
    navigate("/admin/login");
  };

  const linkClass = ({ isActive }) =>
    `flex items-center gap-3 px-6 py-3 text-sm font-medium transition
     ${isActive ? "bg-blue-600 text-white" : "text-gray-300 hover:bg-gray-700"}`;

  return (
    <aside className="fixed left-0 top-0 h-screen w-64 bg-gray-900 flex flex-col">
      {/* Logo */}
      <div className="px-6 py-5 text-xl font-bold text-white border-b border-gray-700">
        ReadyBay Admin
      </div>

      {/* Menu */}
      <nav className="flex-1 py-4 overflow-y-auto">
        <NavLink to="/admin/dashboard" className={linkClass}>
          <LayoutDashboard size={18} /> Dashboard
        </NavLink>
        <NavLink to="/admin/bookings" className={linkClass}>
          <Calendar size={18} /> Bookings
        </NavLink>
        <NavLink to="/admin/services" className={linkClass}>
          <Wrench size={18} /> Services
        </NavLink>
      </nav>

      {/* Logout */}
      <button
        onClick={handleLogout}
        className="flex items-center gap-3 px-6 py-4 text-gray-300 hover:bg-red-600 hover:text-white transition"
      >
        <LogOut size={18} /> Logout
      </button>
    </aside>
  );
};

export default Sidebar;
