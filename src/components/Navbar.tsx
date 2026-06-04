import { NavLink } from "react-router-dom";

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive
    ? "font-label text-[10px] uppercase tracking-[0.15em] text-slate-900 border-b border-slate-900 pb-1"
    : "font-label text-[10px] uppercase tracking-[0.15em] text-slate-500 hover:text-slate-900 transition-colors duration-300";

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-[#fcf8fa]/80 backdrop-blur-xl">
      <div className="flex justify-between items-center h-20 px-8 md:px-12 w-full max-w-[1920px] mx-auto">
        <div className="flex items-center gap-12">
          <NavLink
            to="/"
            className="font-serif text-2xl font-bold tracking-tight text-slate-900"
          >
            CURATOR
          </NavLink>

          <div className="hidden md:flex gap-8 items-center">
            <NavLink to="/" className={navLinkClass}>
              Shop
            </NavLink>

            <NavLink to="/collections" className={navLinkClass}>
              Collections
            </NavLink>

            <NavLink to="/editorial" className={navLinkClass}>
              Editorial
            </NavLink>

            <NavLink to="/our-story" className={navLinkClass}>
              Our Story
            </NavLink>
          </div>
        </div>

        <div className="flex items-center gap-6">{/* icons */}</div>
      </div>

      <div className="bg-[#eae7e9] h-[1px] w-full opacity-20"></div>
    </nav>
  );
};

export default Navbar;
