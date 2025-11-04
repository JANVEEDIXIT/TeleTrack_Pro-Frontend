import { useEffect, useState } from "react";
import { fetchMunicipalities } from "./municipalitiesApi";
import { TableLayout } from "../../layout/TableLayout";

export default function Muncipalities() {
  const [data, setData] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const [totalCount, setTotalCount] = useState("");
  const [totalPageCount, setTotalPageCount] = useState("");

  useEffect(() => {
    const getMunicipalities = async () => {
      try {
        const res = await fetchMunicipalities(currentPage);
        setData(res.data.details || []);
        setTotalCount(res.headers.totalCount);
        setTotalPageCount(res.headers.totalPageCount);
      } catch (error) {
        console.error("Error in fetching municpalites details :", error);
      }
    };
    getMunicipalities();
  }, [currentPage]);

  useEffect(() => {
    console.log(data);
  }, [data]);

  const columns = [
    { header: "ID", accessor: "municipalityId" },
    {
      header: "Municipality",
      accessor: (row) => (
        <>
          <p>{row.municipalityNameEn}</p>
          <p style={{ fontSize: "12px", color: "#555" }}>
            {row.municipalityNameGr}
          </p>
        </>
      ),
    },
    {
      header: "District",
      accessor: (row) => (
        <>
          <p>{row.districtNameEn}</p>
          <p style={{ fontSize: "12px", color: "#555" }}>
            {row.districtNameGr}
          </p>
        </>
      ),
    },
    { header: "Country", accessor: "countryNameEn" },
    { header: "Action", accessor: ":" },
  ];

  return (
    <>
      <TableLayout
        title="Municipalities"
        columns={columns}
        data={data}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
        totalPageCount={totalPageCount}
        totalCount={totalCount}
      />
    </>
  );
}
