import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { removeJwtToken } from '../utils/auth';
import { FaSearch } from 'react-icons/fa';
import { useSearch } from '../SearchContext';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const { searchVal, setSearchVal, triggerSearch, clearSearch } = useSearch();
  const [showMobileMenu, setShowMobileMenu] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    removeJwtToken();
    clearSearch();
    navigate('/login', { replace: true });
  };

  const handleSearchSubmit = () => {
    if (searchVal.trim() !== '') {
      triggerSearch();
      // If we are not on Home, navigate to Home so search results render
      if (location.pathname !== '/') {
        navigate('/');
      }
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      handleSearchSubmit();
    }
  };

  const isHomeActive = location.pathname === '/';
  const isProfileActive = location.pathname === '/my-profile';

  return (
    <nav className="bg-white border-b border-[#DBDBDB] sticky top-0 z-40 w-full" id="header-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Brand Logo */}
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" onClick={clearSearch}>
              <img
                src="https://assets.ccbp.in/frontend/react-js/nxt-watch-logo-light-theme-img.png"
                alt="website logo"
                className="h-8 w-auto object-contain"
              />
            </Link>
          </div>

          {/* Search Column & Links (Desktop Mode) */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <div className="relative w-full flex items-center border border-[#DBDBDB] rounded-md bg-[#EFEFEF]/60 focus-within:bg-white focus-within:border-[#999] transition-colors px-3 py-1.5">
              <input
                type="search"
                placeholder="Search Caption"
                value={searchVal}
                onChange={(e) => setSearchVal(e.target.value)}
                onKeyDown={handleKeyDown}
                className="w-full text-sm bg-transparent border-none outline-none text-[#262626] placeholder:text-gray-400"
              />
              <button
                type="button"
                data-testid="searchIcon"
                onClick={handleSearchSubmit}
                className="text-gray-400 hover:text-zinc-600 focus:outline-none ml-2 cursor-pointer"
              >
                <FaSearch size={14} />
              </button>
            </div>
          </div>

          {/* Navigation Links & Action Buttons (Desktop Mode) */}
          <div className="hidden md:flex items-center space-x-6">
            <Link
              to="/"
              onClick={clearSearch}
              className={`text-sm font-semibold transition-colors ${
                isHomeActive ? 'text-[#405DE6]' : 'text-[#262626]/70 hover:text-[#262626]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/my-profile"
              onClick={clearSearch}
              className={`text-sm font-semibold transition-colors ${
                isProfileActive ? 'text-[#405DE6]' : 'text-[#262626]/70 hover:text-[#262626]'
              }`}
            >
              Profile
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-4 py-1.5 bg-[#405DE6] hover:bg-[#354fbc] active:bg-[#2b419c] text-white font-semibold text-xs rounded-md transition-colors cursor-pointer"
            >
              Logout
            </button>
          </div>

          {/* Hamburger Menu (Mobile Mode) */}
          <div className="flex md:hidden items-center">
            <button
              type="button"
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="text-[#262626] hover:text-black focus:outline-none"
            >
              {showMobileMenu ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer/Dropdown Dropdown */}
      {showMobileMenu && (
        <div className="md:hidden border-t border-[#DBDBDB] bg-white px-4 pt-3 pb-4 space-y-4">
          <div className="relative w-full flex items-center border border-[#DBDBDB] rounded-md bg-[#EFEFEF]/60 px-3 py-1.5">
            <input
              type="search"
              placeholder="Search Caption"
              value={searchVal}
              onChange={(e) => setSearchVal(e.target.value)}
              onKeyDown={handleKeyDown}
              className="w-full text-sm bg-transparent border-none outline-none text-[#262626] placeholder:text-gray-400"
            />
            <button
              type="button"
              data-testid="searchIcon"
              onClick={() => {
                handleSearchSubmit();
                setShowMobileMenu(false);
              }}
              className="text-gray-400 hover:text-zinc-600 focus:outline-none ml-2"
            >
              <FaSearch size={14} />
            </button>
          </div>

          <div className="flex flex-col space-y-3">
            <Link
              to="/"
              onClick={() => {
                clearSearch();
                setShowMobileMenu(false);
              }}
              className={`text-sm font-semibold transition-colors ${
                isHomeActive ? 'text-[#405DE6]' : 'text-[#262626]/70 hover:text-[#262626]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/my-profile"
              onClick={() => {
                clearSearch();
                setShowMobileMenu(false);
              }}
              className={`text-sm font-semibold transition-colors ${
                isProfileActive ? 'text-[#405DE6]' : 'text-[#262626]/70 hover:text-[#262626]'
              }`}
            >
              Profile
            </Link>
            <button
              type="button"
              onClick={() => {
                handleLogout();
                setShowMobileMenu(false);
              }}
              className="text-left w-full pointer-events-auto px-4 py-2 bg-[#405DE6] hover:bg-[#354fbc] text-white font-semibold text-xs rounded-md transition-colors"
            >
              Logout
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
