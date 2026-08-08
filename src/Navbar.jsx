import { BookOpen, LayoutDashboard, LibraryBig, LogOut, Repeat, User, UserCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const isActive = (path) => location.pathname.startsWith(path);

  const handleLogout = () => {
    setMenuOpen(false);
    localStorage.removeItem("userId");
    toast.success("Logged out successfully");
    navigate("/user/login");
  };

  return (
    <nav className="flex items-center justify-between bg-white border-b border-pink-100 px-8 py-3.5">
      <div className="flex items-center gap-2.5">
        <div className="flex items-center justify-center w-8 h-8 rounded-md bg-pink-500 text-white">
          <LibraryBig size={18} strokeWidth={2.5} />
        </div>
        <span className="text-pink-900 text-base font-bold tracking-tight">
          Project LMS
        </span>
      </div>

      <div className="flex items-center gap-6">
        <div className="flex items-center gap-1">
          <Link
            to="/dashboard"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/dashboard")
                ? "bg-pink-100 text-pink-700"
                : "text-pink-700/70 hover:bg-pink-50 hover:text-pink-700"
            }`}
          >
            <LayoutDashboard size={16} strokeWidth={2} />
            Dashboard
          </Link>

          <Link
            to="/book"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/book")
                ? "bg-pink-100 text-pink-700"
                : "text-pink-700/70 hover:bg-pink-50 hover:text-pink-700"
            }`}
          >
            <BookOpen size={16} strokeWidth={2} />
            Book
          </Link>
          <Link
            to="/borrow"
            className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
              isActive("/borrow")
                ? "bg-pink-100 text-pink-700"
                : "text-pink-700/70 hover:bg-pink-50 hover:text-pink-700"
            }`}
          >
            <Repeat size={16} strokeWidth={2} />
            Borrow
          </Link>
        </div>

        <div className="relative" ref={menuRef}>
          <button
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label="Account menu"
            className="flex items-center justify-center w-9 h-9 rounded-full bg-pink-50 border border-pink-200 text-pink-600 cursor-pointer transition-colors hover:bg-pink-100 hover:border-pink-300"
          >
            <User size={18} strokeWidth={2} />
          </button>

          {menuOpen && (
            <div className="absolute top-[46px] right-0 bg-white border border-pink-100 rounded-lg min-w-[160px] p-1.5 shadow-lg shadow-pink-100 z-20">
              <Link
                to="/user/profile"
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-2.5 px-3 py-2.5 text-sm text-pink-900 rounded-md transition-colors hover:bg-pink-50"
              >
                <UserCircle size={16} strokeWidth={2} />
                Profile
              </Link>
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 text-sm text-rose-500 rounded-md transition-colors hover:bg-rose-50"
              >
                <LogOut size={16} strokeWidth={2} />
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;