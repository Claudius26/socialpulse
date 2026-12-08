import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router";
import { useSelector, useDispatch } from "react-redux";
import { logoutUser, selectCurrentUser } from "../features/auth/authSlice";
import accountIcon from "../images/account.svg";
import Logo from "./Logo";
import Sidebar from "./Sidebar";
import { Menu, X, ChevronDown, Moon, Sun } from "lucide-react";
import { applyTheme, getInitialTheme } from "../utils/theme";
import { availableBalance } from "../utils/wallet";

function Navbar({ isLanding = false }) {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector(selectCurrentUser);

  const [accountOpen, setAccountOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const toggleAccount = () => setAccountOpen((v) => !v);

  const toggleSidebar = () => {
    setSidebarOpen((v) => {
      const next = !v;
      if (next) {
        setAccountOpen(false);
        setHistoryOpen(false);
      }
      return next;
    });
  };

  const toggleHistory = () => setHistoryOpen((v) => !v);


  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => setTheme((t) => (t === "dark" ? "light" : "dark"));

  const handleLogout = () => {
    dispatch(logoutUser());
    navigate("/login");
    setAccountOpen(false);
    setHistoryOpen(false);
    setSidebarOpen(false);
  };

  const closeAccountDropdown = () => setAccountOpen(false);

  useEffect(() => {
    if (sidebarOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
    return () => (document.body.style.overflow = "");
  }, [sidebarOpen]);

  useEffect(() => {
    const onDown = () => {
      setAccountOpen(false);
      setHistoryOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    return () => document.removeEventListener("mousedown", onDown);
  }, []);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY || 0;
      setScrolled(y > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navClassName = useMemo(() => {
    const base =
      "fixed top-0 left-0 w-full z-50 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md text-slate-700 dark:text-slate-100 border-b border-slate-200 dark:border-slate-800 transition-all duration-300";
    const size = scrolled ? "py-2" : "py-4";
    const shadow = scrolled
      ? "shadow-[0_10px_30px_-18px_rgba(0,0,0,0.45)]"
      : "shadow-[0_8px_24px_-18px_rgba(0,0,0,0.25)]";
    return `${base} ${size} ${shadow}`;
  }, [scrolled]);

  const innerClassName = useMemo(() => {
    return `mx-auto w-full max-w-6xl px-4 md:px-6 flex items-center justify-between transition-all duration-300`;
  }, []);

  const logoBoxClassName = useMemo(() => {
    return `rounded-lg bg-brand-600 flex items-center justify-center text-white font-bold shadow-md transition-all duration-300 ${scrolled ? "w-9 h-9" : "w-10 h-10"
      }`;
  }, [scrolled]);

  const brandTextClassName = useMemo(() => {
    return `font-bold text-slate-900 dark:text-white transition-all duration-300 ${scrolled ? "text-base" : "text-lg"
      }`;
  }, [scrolled]);

  return (
    <>
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      <nav className={navClassName}>
        <div className={innerClassName}>
          <div className="flex items-center gap-8">
            <Link to={user ? "/dashboard" : "/"} className="flex items-center">
              <Logo size={scrolled ? 34 : 38} />
            </Link>

            <div className="hidden md:flex items-center gap-3 lg:gap-4 ml-2">
              {user && (
                <>
                  <Link to="/dashboard" className="hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    Dashboard
                  </Link>

                  <Link to="/deposits" className="hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    Fund Wallet
                  </Link>

                  <Link
                    to="/usa_numbers"
                    className="px-3 py-1.5 rounded-lg bg-brand-600 text-white hover:bg-brand-700 transition-colors text-sm lg:text-[13px]"
                  >
                    USA Numbers
                  </Link>

                  <Link to="/virtual_numbers" className="hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    GET All Countries Numbers
                  </Link>

                  <Link to="/boost" className="hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    Boost Social Media
                  </Link>

                  <div className="relative" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
                    <button
                      onClick={toggleHistory}
                      className="flex items-center hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]"
                    >
                      History{" "}
                      <ChevronDown size={16} className={`ml-1 transition ${historyOpen ? "rotate-180" : ""}`} />
                    </button>

                    {historyOpen && (
                      <div className="absolute top-full mt-3 bg-white dark:bg-slate-900 text-slate-800 dark:text-slate-200 rounded-xl shadow-lg py-2 w-52 border border-slate-200 dark:border-slate-800">
                        <Link
                          to="/transactions"
                          className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                          onClick={() => setHistoryOpen(false)}
                        >
                          Transaction History
                        </Link>
                        <Link
                          to="/boost_history"
                          className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                          onClick={() => setHistoryOpen(false)}
                        >
                          Boost History
                        </Link>
                        <Link
                          to="/number_history"
                          className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                          onClick={() => setHistoryOpen(false)}
                        >
                          Number History
                        </Link>
                      </div>
                    )}
                  </div>

                  <Link to="/faq" className="hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    FAQs
                  </Link>
                </>
              )}

              {!user && (
                <>
                  <Link to="/#home" className="text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    Home
                  </Link>
                  <Link to="/#services" className="text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    Services
                  </Link>
                  <Link to="/#about" className="text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    About Us
                  </Link>
                  <Link to="/#contact" className="text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    Contact Us
                  </Link>
                  <Link to="/#how-to-use" className="text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    How to use
                  </Link>
                  <Link to="/faq" className="text-slate-700 dark:text-slate-200 hover:text-brand-700 dark:hover:text-brand-400 transition text-sm lg:text-[13px]">
                    FAQ
                  </Link>
                </>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <button
              onClick={toggleTheme}
              className="inline-flex items-center justify-center w-10 h-10 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Toggle theme"
              type="button"
            >
              {theme === "dark" ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {user?.wallet && (
              <div
                className={`hidden md:flex items-center gap-1 bg-slate-50 dark:bg-slate-800 px-4 rounded-lg border border-slate-200 dark:border-slate-700 transition-all duration-300 ${scrolled ? "py-1" : "py-1.5"
                  }`}
              >
                <span className="text-[11px] text-slate-500 dark:text-slate-400">Balance</span>
                <span className="font-semibold text-[12px] text-slate-900 dark:text-slate-100">
                  {user.wallet.currency} {availableBalance(user.wallet).toFixed(2)}
                </span>
              </div>
            )}

            {user && (
              <div className="relative hidden md:block" onClick={(e) => e.stopPropagation()} onMouseDown={(e) => e.stopPropagation()}>
                <button onClick={toggleAccount} className="flex items-center" type="button">
                  <img
                    src={accountIcon}
                    alt="Account"
                    className={`rounded-full transition-all duration-300 dark:invert ${scrolled ? "w-10 h-10" : "w-11 h-11"}`}
                  />
                </button>

                {accountOpen && (
                  <div className="absolute right-0 mt-3 w-64 bg-white dark:bg-slate-900 shadow-lg rounded-xl py-2 z-20 border border-slate-200 dark:border-slate-800 overflow-hidden">
                    <div className="px-4 py-3 border-b border-slate-200 dark:border-slate-800">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">{user.full_name}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400">{user.email}</p>
                    </div>

                    <Link
                      to="/profile"
                      className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                      onClick={closeAccountDropdown}
                    >
                      Profile
                    </Link>
                    <Link
                      to="/developer"
                      className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                      onClick={closeAccountDropdown}
                    >
                      Developer API
                    </Link>
                    <Link
                      to="/change-password"
                      className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                      onClick={closeAccountDropdown}
                    >
                      Change Password
                    </Link>
                    <Link
                      to="/report-issue"
                      className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                      onClick={closeAccountDropdown}
                    >
                      Report an Issue
                    </Link>
                    <Link
                      to="/support"
                      className="block px-4 py-2 hover:bg-slate-100 dark:hover:bg-slate-800"
                      onClick={closeAccountDropdown}
                    >
                      Contact Support
                    </Link>

                    <button
                      onClick={handleLogout}
                      className="w-full text-left px-4 py-2 hover:bg-rose-50 dark:hover:bg-rose-950/40 text-rose-600 dark:text-rose-400"
                      type="button"
                    >
                      Logout
                    </button>
                  </div>
                )}
              </div>
            )}

            {!user && (
              <div className="hidden md:flex items-center gap-2">
                <Link to="/login" className="btn btn-sm btn-ghost">
                  Login
                </Link>
                <Link to="/register" className="btn btn-sm btn-primary">
                  Sign Up
                </Link>
              </div>
            )}

            <button
              className="md:hidden p-2 rounded-lg text-slate-700 dark:text-slate-100 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              onClick={toggleSidebar}
              aria-label={sidebarOpen ? "Close menu" : "Open menu"}
              type="button"
            >
              {sidebarOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
