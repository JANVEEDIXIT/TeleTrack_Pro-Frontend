import { useEffect, useState } from "react";
import { TableLayout } from "../../layout/TableLayout";
import { fetchCountries } from "./countriesApi";

export default function Countries() {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState("");
  const [totalPageCount, setTotalPageCount] = useState("");

  useEffect(() => {
    const getCountries = async () => {
      try {
        const res = await fetchCountries(currentPage);
        setData(res.data.details || []);
        setTotalCount(res.headers.totalCount);
        setTotalPageCount(res.headers.totalPageCount);
      } catch (error) {
        console.error("Error fetching countires :", error);
      }
    };

    getCountries();
  }, [currentPage]);

  const columns = [
    { header: "ID", accessor: "countryId" },
    { header: "Country", accessor: "countryNameEn" },
    { header: "Actions", accessor: ":" },
  ];

  return (
    <TableLayout
      title="Countries"
      columns={columns}
      data={data}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      totalPageCount={totalPageCount}
      totalCount={totalCount}
    />
  );
}
