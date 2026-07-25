function Navbar() {
  return (
    <nav className="flex items-center justify-between px-10 py-5 shadow-md bg-white">
      <h1 className="text-3xl font-bold text-blue-600">
        CampusConnect AI
      </h1>

      <div className="space-x-4">
        <button className="px-5 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700">
          Student Login
        </button>

        <button className="px-5 py-2 rounded-lg border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white">
          Organizer Login
        </button>
      </div>
    </nav>
  );
}

export default Navbar;