import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col items-center justify-center p-6 text-center" id="not-found-root">
      <img
        src="https://assets.ccbp.in/frontend/react-js/not-found-img.png"
        alt="page not found"
        className="w-80 h-auto mb-8 max-w-sm object-contain select-none"
      />
      <h1 className="text-2xl font-bold font-sans text-zinc-900 mb-2">Page Not Found</h1>
      <p className="text-sm font-sans text-zinc-500 mb-6 max-w-sm px-4">
        We are sorry, the page you requested could not be found. Please go back to the home page.
      </p>
      <Link
        to="/"
        className="px-6 py-2.5 bg-[#405DE6] hover:bg-[#354fbc] active:bg-[#2b419c] text-white font-semibold text-sm rounded-md transition-colors cursor-pointer"
        id="not-found-home-link"
      >
        Home Page
      </Link>
    </div>
  );
}
