import "../../styles/tableLayout.scss";

export function TableLayout({ title, columns, data }) {
  return (
    <div className="main-content-bg">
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
              <tr className="tb-td-row" key={i}>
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
      </div>
    </div>
  );
}
