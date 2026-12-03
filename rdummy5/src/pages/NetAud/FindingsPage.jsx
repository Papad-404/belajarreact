import { useState } from "react";
import SideSearch from "../../components/SideSearch";
import Base from "../../components/Base";
import CustomizedTables from "../../components/CustomTable";
import { goldenColumns, goldenRows } from '../../data/dataTabel';
import { Options3 } from "../../data/filterOptions";

function FindingsPage() {
  const [section3, setSection3] = useState(Options3[0] ?? "");
  return (
    <div className="space-y-2 bg-white dark:bg-slate-900 overflow-hidden">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Findings</h2>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <SideSearch />

        <div className="md:col-span-3">
          <Base
            title="Grafik"
            showDropdown
            dropdownOptions={[
              {
                label: "",
                value: section3,
                options: Options3,
              },
            ]}
            onDropdownChange={(val) => setSection3(val)}>
            <CustomizedTables columns={goldenColumns} data={goldenRows} />
          </Base>
        </div>
      </div>
    </div>
  );
}

export default FindingsPage;