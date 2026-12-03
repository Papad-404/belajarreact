import FilterControls from "./FilterControls";

export default function Base({
  title,
  children,
  showSearch = false,
  searchValue,
  searchPlaceholder = "Cari data...",
  onSearchChange,
  showDropdown = false,
  dropdownOptions = [],
  onDropdownChange,
}) {
  return (
    <div className="base-card">
      <div className="base-header">
        <h3 className="base-title">{title}</h3>
        {(showSearch || showDropdown) && (
          <FilterControls
            showSearch={showSearch}
            searchValue={searchValue}
            searchPlaceholder={searchPlaceholder}
            onSearchChange={onSearchChange}
            showDropdown={showDropdown}
            dropdownOptions={dropdownOptions}
            onDropdownChange={onDropdownChange}
          />
        )}
      </div>

      <div className="base-body">
        {children || "Area Konten / Tabel / Grafik"}
      </div>
    </div>
  );
}