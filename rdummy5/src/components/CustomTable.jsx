import { useState } from 'react';
import {
  ChevronRight,
  ChevronLeft,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';

function CustomizedTables({
  columns = [],
  data = [],
  maxHeight = '320px',
  cellWidth = '260px',
  cellHeight = '48px',
  rowsPerPageOptions = [5, 10, 25],
  initialRowsPerPage = 5,
}) {
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(initialRowsPerPage);

  const totalRows = data.length;
  const totalPages = Math.max(1, Math.ceil(totalRows / rowsPerPage));
  const safePage = Math.min(page, totalPages - 1);
  const startIndex = safePage * rowsPerPage;
  const currentRows = data.slice(startIndex, startIndex + rowsPerPage);

  const handleChangeRowsPerPage = (e) => {
    setRowsPerPage(Number(e.target.value));
    setPage(0);
  };

  const tableVars = {
    '--col-count': Math.max(columns.length, 1),
    '--cell-width': cellWidth,
    '--cell-height': cellHeight,
  };

  return (
    <div className="custom-table-card">
      <div className="custom-table-scroll" style={{ maxHeight }}>
        <table className="custom-table" style={tableVars}>
          <thead>
            <tr>
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={col.align === 'right' ? 'col-num' : 'col-label'}
                >
                  {col.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {currentRows.length > 0 ? (
              currentRows.map((row, rowIndex) => (
                <tr key={row.id ?? rowIndex} className="row-data">
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={col.align === 'right' ? 'col-num' : 'col-label'}
                    >
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={columns.length || 1} className="empty-cell">
                  Tidak ada data
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="pagination-bar">
        <div className="rows-per-page-box">
          <span>Rows per page:</span>
          <select
            value={rowsPerPage}
            onChange={handleChangeRowsPerPage}
            className="rows-per-page-select"
          >
            {rowsPerPageOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="page-range">
          {totalRows === 0
            ? '0–0 of 0'
            : `${startIndex + 1}–${Math.min(startIndex + rowsPerPage, totalRows)} of ${totalRows}`}
        </div>

        <div className="pagination-nav">
          <button
            type="button"
            onClick={() => setPage(0)}
            disabled={safePage === 0}
            title="First Page"
            className="pagination-btn"
          >
            <ChevronsLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => setPage((prev) => Math.max(0, prev - 1))}
            disabled={safePage === 0}
            title="Previous Page"
            className="pagination-btn"
          >
            <ChevronLeft size={18} />
          </button>

          <button
            type="button"
            onClick={() => setPage((prev) => Math.min(totalPages - 1, prev + 1))}
            disabled={safePage >= totalPages - 1 || totalRows === 0}
            title="Next Page"
            className="pagination-btn"
          >
            <ChevronRight size={18} />
          </button>

          <button
            type="button"
            onClick={() => setPage(totalPages - 1)}
            disabled={safePage >= totalPages - 1 || totalRows === 0}
            title="Last Page"
            className="pagination-btn"
          >
            <ChevronsRight size={18} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default CustomizedTables;