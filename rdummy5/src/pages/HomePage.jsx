import { useState } from "react";
import Base from "../components/Base";
import CardGridList from "../components/CardList";
import FilterSelect from "../components/FilterSelect";
import { cardItems } from "../data/cardItems";
import { MonthRange, Region, TipeIn, Options3, } from "../data/filterOptions";
import CustomizedTables from "../components/CustomTable";
import { goldenColumns, goldenRows } from "../data/dataTabel";
import GreyBG from "../assets/bggrey.jpg"

function HomePage() {
  const [section1, setSection1] = useState(MonthRange[0] ?? "");
  const [section2, setSection2] = useState(Region[0] ?? "");
  const [section3, setSection3] = useState(Options3[0] ?? "");
  const [section4, setSection4] = useState(TipeIn[0]?.value ?? "");

  return (
    <div className="space-y-2 bg-white dark:bg-slate-900 h-screen">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
          Dashboard
        </h2>

        <div className="flex gap-1">
          <FilterSelect
            options={MonthRange}
            value={section1}
            onChange={setSection1}
          />
          <FilterSelect
            options={Region}
            value={section2}
            onChange={setSection2}
          />
          <FilterSelect
            options={TipeIn}
            value={section4}
            onChange={setSection4}
          />
        </div>
      </div>

      <div className="py-1 space-y-3">
        <CardGridList items={cardItems} />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
          <Base title="Map">

          </Base>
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
            <p className="text-sm">{/* section3 */}</p>
            <img src={GreyBG} alt="" height="100%" width="100%"/>
          </Base>
        </div>

        <Base
          title="Base"
          showSearch
          showDropdown
          dropdownOptions={Options3}>
          <CustomizedTables columns={goldenColumns} data={goldenRows} />
        </Base>
      </div>
    </div>
  );
}

export default HomePage;