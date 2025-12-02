import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full py-4 px-4 bg-orange-500  rounded-2xl shadow-lg">
      <div className="max-w-6xl mx-auto">

        {/* MOBILE LAYOUT */}
        <div className="flex flex-col items-center gap-3 md:hidden ">
          <h1 className="text-2xl font-bold text-white text-center">
            🍽️ Recipe App
          </h1>

          <div className="w-full flex justify-between px-4">
            <Link
              to="/"
              className="px-4 py-2 bg-white rounded-lg shadow text-sm hover:bg-orange-100"
            >
              🏠 Home
            </Link>

            <Link
              to="/favorites"
              className="px-4 py-2 bg-white rounded-lg shadow text-sm hover:bg-orange-100"
            >
              ❤️ Favorites
            </Link>
          </div>
        </div>

        {/* DESKTOP LAYOUT */}
        <div className="hidden md:flex items-center justify-between relative">

          {/* LEFT — HOME */}
          <Link
            to="/"
            className="px-4 py-2 bg-white rounded-lg shadow z-10"
          >
            🏠 Home
          </Link>

          {/* CENTER — TITLE */}
          <h1 className="text-3xl font-bold text-white absolute left-1/2 -translate-x-1/2">
            🍽️ Recipe App
          </h1>

          {/* RIGHT — FAVORITES */}
          <Link
            to="/favorites"
            className="px-4 py-2 bg-white rounded-lg shadow z-10"
          >
            ❤️ Favorites
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
