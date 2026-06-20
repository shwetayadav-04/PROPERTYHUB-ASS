function SearchFilter({
  searchLocation,
  setSearchLocation,
}) {
  return (
    <div>
      <input
        type="text"
        placeholder="Search by location"
        value={searchLocation}
        onChange={(e) =>
          setSearchLocation(e.target.value)
        }
      />
    </div>
  );
}

export default SearchFilter;