import "../../styles/tableLayout.scss";
import Pagination from "../Pagination/Pagination";

export function TableLayout({
  title,
  columns,
  data,
  currentPage,
  setCurrentPage,
  totalPageCount,
  totalCount,
}) {
  return (
    <>
      <div className="tb-container">
        <div className="tb-data-heading">
          <p>{title}</p>
          <button>+ Create {title}</button>
        </div>
        <table className="data-table">
          <thead>
            <tr className="tb-th-row">
              {columns.map((col, i) => (
                <th key={i}>{col.header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {data.map((row, i) => (
              <tr
                className={
                  title === "Countries" ? "tb-td-row-country" : "tb-td-row"
                }
                key={i}
              >
                {columns.map((col, j) => (
                  <td key={j}>
                    {typeof col.accessor === "function"
                      ? col.accessor(row)
                      : row[col.accessor]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <Pagination
          currentPage={currentPage}
          totalPageCount={totalPageCount}
          setCurrentPage={setCurrentPage}
          totalCount={totalCount}
        />
      </div>
    </>
  );
}
