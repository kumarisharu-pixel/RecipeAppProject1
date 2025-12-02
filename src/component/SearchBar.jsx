function SearchBar({ setSearchQuery }) {
  return (
    <div className="w-full flex justify-center mt-8 mb-4">
      <input
        type="text"
        placeholder="Search recipes..."
        onChange={(e) => setSearchQuery(e.target.value)}
      className="w-full p-3 rounded-xl shadow border border-orange-300 focus:ring-2 focus:ring-orange-400 focus:outline-none bg-white/70"
      />
    </div>
  );
}

export default SearchBar;
