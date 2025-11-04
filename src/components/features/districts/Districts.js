import { useEffect, useState } from "react";
import { TableLayout } from "../../layout/TableLayout";
import { fetchDistricts } from "./districtApi";

export default function Districts() {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState("");
  const [totalPageCount, setTotalPageCount] = useState("");

  useEffect(() => {
    const getDistricts = async () => {
      try {
        const res = await fetchDistricts(currentPage);
        setData(res.data.details || []);
        setTotalCount(res.headers.totalCount);
        setTotalPageCount(res.headers.totalPageCount);
        console.log("total page count is:", totalPageCount);
      } catch (error) {
        console.error("Error fetching districts :", error);
      }
    };

    getDistricts();
  }, [currentPage]);

  useEffect(() => {
    console.log(data);
  }, [data]);

  const columns = [
    { header: "ID", accessor: "districtId" },
    {
      header: "District Name",
      accessor: (row) => (
        <>
          <p>{row.districtNameEn}</p>
          <p style={{ fontSize: "0.9rem", color: "#555" }}>
            {row.districtNameGr}
          </p>
        </>
      ),
    },
    { header: "Country Name", accessor: "countryNameEn" },
    { header: "action", accessor: ":" },
  ];

  return (
    <TableLayout
      title="District"
      columns={columns}
      data={data}
      currentPage={currentPage}
      setCurrentPage={setCurrentPage}
      totalCount={totalCount}
      totalPageCount={totalPageCount}
    />
  );
}
