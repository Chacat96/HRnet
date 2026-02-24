import { useState, useMemo } from "react";
import "../styles/css/Tables.css";

const Table = ({ data, columns }) => {
  const [search, setSearch] = useState("");
  const [entriesPerPage, setEntriesPerPage] = useState(5);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Filtrer les données selon la recherche
  const filteredData = useMemo(() => {
    if (!search) return data;
    return data.filter((row) =>
      columns.some((col) =>
        String(row[col.accessor]).toLowerCase().includes(search.toLowerCase())
      )
    );
  }, [search, data, columns]);

  // Trier les données
  const sortedData = useMemo(() => {
    if (!sortConfig.key) return filteredData;
    return [...filteredData].sort((a, b) => {
      if (a[sortConfig.key] < b[sortConfig.key]) return sortConfig.direction === "asc" ? -1 : 1;
      if (a[sortConfig.key] > b[sortConfig.key]) return sortConfig.direction === "asc" ? 1 : -1;
      return 0;
    });
  }, [filteredData, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(sortedData.length / entriesPerPage);
  
  const currentData = useMemo(() => {
    const start = (currentPage - 1) * entriesPerPage;
    return sortedData.slice(start, start + entriesPerPage);
  }, [sortedData, currentPage, entriesPerPage]);

  // Fonctions next/prev
  const nextPage = () => setCurrentPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setCurrentPage((p) => Math.max(p - 1, 1));

  return (
    <div className="table">
      {/* Entrées par page et recherche */}
      <div className="table__controls">
        <label>
          Show{" "}
          <select
            value={entriesPerPage}
            onChange={(e) => { 
              setEntriesPerPage(Number(e.target.value)); 
              setCurrentPage(1); 
            }}
          >
            {[5, 10, 20].map((num) => (
              <option key={num} value={num}>
                {num}
              </option>
            ))}
          </select>{" "}
          entries
        </label>

        <label>
          Search :{" "}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      {/* Tableau */}
      <table>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
              key={col.accessor}
              onClick={() => setSortConfig(prev => ({
                key: col.accessor,
                direction: prev.key === col.accessor && prev.direction === "asc" ? "desc" : "asc"
              }))}
              style={{ cursor: "pointer", userSelect: "none" }}
            >
              {col.Header}
              <span className="sort-icons">
                <span style={{ opacity: sortConfig.key === col.accessor && sortConfig.direction === "asc" ? 1 : 0.2 }}>▲</span>
                <span style={{ opacity: sortConfig.key === col.accessor && sortConfig.direction === "desc" ? 1 : 0.2 }}>▼</span>
              </span>
            </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {currentData.map((row, index) => (
            <tr key={index}>
              {columns.map((col) => (
                <td key={col.accessor}>
                {col.accessor.toLowerCase().includes("date") && row[col.accessor]
                  ? new Date(row[col.accessor]).toLocaleDateString("fr-FR") // dd/MM/yyyy
                  : row[col.accessor]}
              </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>

      {/* Pagination info */}
      <div className="table__footer">
        <span>
          Showing {filteredData.length === 0 ? 0 : (currentPage - 1) * entriesPerPage + 1} to{" "}
          {Math.min(currentPage * entriesPerPage, sortedData.length)} of {sortedData.length} entries
        </span>

        <div className="table__footer__buttons">
          <button onClick={prevPage} disabled={currentPage === 1}>
            Previous
          </button>
          <button onClick={nextPage} disabled={currentPage === totalPages || totalPages === 0}>
            Next
          </button>
        </div>
      </div>
    </div>
  );
};

export default Table;
