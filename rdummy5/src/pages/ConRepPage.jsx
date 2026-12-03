import { useState } from "react";
import Base from "../components/Base"
import CustomizedTables from "../components/CustomTable";
import { goldenColumns, goldenRows } from '../data/dataTabel';
import { Options3 } from "../data/filterOptions";

function ConRepPage() {
  const [section3, setSection3] = useState(Options3[0] ?? "");
  return (
    <div className="space-y-2 bg-white dark:bg-slate-900 overflow-hidden">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Configuation Rep</h2>
      <Base title="Base"
        showSearch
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
  );
}

export default ConRepPage