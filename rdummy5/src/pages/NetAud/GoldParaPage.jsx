import Base from '../../components/Base';
import CustomizedTables from '../../components/CustomTable';
import { goldenColumns, goldenRows } from '../../data/dataTabel';

function GoldParaPage() {
  return (
    <div className="space-y-2 overflow-hidden bg-white dark:bg-slate-900">
      <h2 className="text-2xl font-bold text-gray-800 dark:text-white">
        Golden Parameter
      </h2>
      <Base title="Base">
        <CustomizedTables columns={goldenColumns} data={goldenRows} />
      </Base>
    </div>
  );
}

export default GoldParaPage;