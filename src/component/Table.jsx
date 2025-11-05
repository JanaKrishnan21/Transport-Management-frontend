import React from "react";
import "./Table.css";

const Table = ({ columns, data }) => {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-white border border-gray-200 rounded shadow-sm custom-table">
        <thead className="bg-gray-100">
          <tr>
            {columns.map((col, idx) => (
              <th
                key={idx}
                className="text-left px-4 py-2 text-sm font-semibold text-gray-700"
              >
                {typeof col === "string" ? col : col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length > 0 ? (
            data.map((row, rowIdx) => (
              <tr key={rowIdx} className="hover:bg-gray-50 transition">
                {columns.map((col, colIdx) => {
                  const key = typeof col === "string" ? col : col.accessor;
                  const content =
                    typeof col === "string"
                      ? row[col]
                      : col.render
                      ? col.render(row)
                      : row[col.accessor];
                  return (
                    <td key={colIdx} className="px-4 py-2 text-sm text-gray-800">
                      {content}
                    </td>
                  );
                })}
              </tr>
            ))
          ) : (
            <tr>
              <td
                colSpan={columns.length}
                className="text-center px-4 py-6 text-gray-500"
              >
                No data available
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}


export default Table;
