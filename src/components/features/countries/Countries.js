import { useEffect, useState } from "react";
import { TableLayout } from "../../layout/TableLayout";
import { fetchCountries } from "./countriesApi";

export default function Countries() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const getCountries = async () => {
      try {
        const res = await fetchCountries();
        setData(res.details || []);
      } catch (error) {
        console.error("Error fetching countires :", error);
      }
    };

    getCountries();
  }, []);

  useEffect(() => {
    console.log(data);
  }, [data]);

  const columns = [
    { header: "ID", accessor: "countryId" },
    { header: "Country", accessor: "countryNameEn" },
    { header: "Actions", accessor: ":" },
  ];

  return <TableLayout title="Countries" columns={columns} data={data} />;
}
