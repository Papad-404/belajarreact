import FilterSelect from "./FilterSelect";

export default function FilterControls({
  // Search bisa:
  // - true / false
  // - object: { placeholder: "Cari IP...", value, onChange }
  // - array of objects: [{ id: "ip", placeholder: "Cari IP..." }, { id: "path", placeholder: "Cari Endpoint..." }]
  showSearch = false,
  searchValue,
  searchPlaceholder = "Cari data...",
  onSearchChange,

  // Dropdown bisa:
  // - ["A", "B"] (1 dropdown)
  // - [["A", "B"], ["X", "Y"]] (2 dropdown)
  // - [{ id: "severity", label: "Severity:", options: [...] }, { id: "status", label: "Status:", options: [...] }] (2+ dropdown dengan label)
  showDropdown = false,
  dropdownOptions = [],
  onDropdownChange,
}) {
  // 1. Normalisasi Search (bisa 1 atau banyak)
  const searchList = (() => {
    if (!showSearch) return [];

    if (Array.isArray(showSearch)) {
      return showSearch.map((item, idx) =>
        typeof item === "object" && item !== null
          ? { id: item.id ?? `search-${idx}`, ...item }
          : { id: `search-${idx}`, placeholder: String(item) }
      );
    }

    if (typeof showSearch === "object" && showSearch !== null) {
      return [{ id: showSearch.id ?? "search-0", ...showSearch }];
    }

    return [
      {
        id: "search-0",
        placeholder: searchPlaceholder,
        value: searchValue,
        onChange: onSearchChange,
      },
    ];
  })();

  // 2. Normalisasi Dropdown (bisa 1, 2, 3, atau lebih)
  const isConfigObject =
    Array.isArray(dropdownOptions) &&
    dropdownOptions.length > 0 &&
    typeof dropdownOptions[0] === "object" &&
    !Array.isArray(dropdownOptions[0]) &&
    "options" in dropdownOptions[0];

  const normalizedGroups =
    !showDropdown || dropdownOptions.length === 0
      ? []
      : isConfigObject
        ? dropdownOptions
        : Array.isArray(dropdownOptions[0])
          ? dropdownOptions.map((opts, idx) => ({ id: `dd-${idx}`, options: opts }))
          : [{ id: "dd-0", options: dropdownOptions }];

  return (
    <div className="base-control flex flex-wrap items-center gap-2">
      {/* Render 1 atau banyak Search */}
      {searchList.map((item, index) => (
        <input
          key={item.id ?? index}
          type="text"
          className="base-input"
          placeholder={item.placeholder ?? searchPlaceholder}
          disabled={Boolean(item.disabled)}
          {...(item.value !== undefined ? { value: item.value } : {})}
          onChange={(e) => {
            const val = e.target.value;
            // Kalau search item punya onChange sendiri pakai itu, kalau tidak pakai onSearchChange global
            if (item.onChange) {
              item.onChange(val, index, item.id);
            } else {
              onSearchChange?.(val, index, item.id);
            }
          }}
        />
      ))}

      {/* Render 1, 2, 3, atau lebih Dropdown */}
      {normalizedGroups.map((group, groupIndex) => (
        <FilterSelect
          key={group.id ?? groupIndex}
          label={group.label}
          placeholder={group.placeholder}
          value={group.value}
          defaultValue={group.defaultValue}
          disabled={group.disabled}
          options={group.options}
          onChange={(val) => {
            if (group.onChange) {
              group.onChange(val, groupIndex, group.id);
            } else {
              onDropdownChange?.(val, groupIndex, group.id);
            }
          }}
        />
      ))}
    </div>
  );
}