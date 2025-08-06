import { useEffect, useState } from "react";
import { fetchData } from "../services/api";
import ChartBlock from "../components/ChartBlock";
import DataTable from "../components/DataTable";
import Filters from "../components/Filters";

const getToday = () => new Date().toISOString().slice(0, 10);

const StocksPage = () => {
  const [stocks, setStocks] = useState([]);
  const [filters, setFilters] = useState({
    dateFrom: getToday(),
    page: 1,
    limit: 50,
  });

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchData("stocks", filters);
      setStocks(data?.data || []);
    };
    loadData();
  }, [filters]);

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Склады</h1>
      <Filters filters={filters} setFilters={setFilters} />
      <ChartBlock data={stocks} labelField="stock_id" valueField="quantity" />
      <DataTable data={stocks} />

      <div className="d-flex justify-content-center align-items-center gap-3 mt-4">
        <button
          className="btn btn-outline-primary"
          disabled={filters.page === 1}
          onClick={() => setFilters({ ...filters, page: filters.page - 1 })}
        >
          ⬅️ Oldingi
        </button>
        <span className="fw-bold">Sahifa: {filters.page}</span>
        <button
          className="btn btn-outline-primary"
          onClick={() => setFilters({ ...filters, page: filters.page + 1 })}
        >
          Keyingi ➡️
        </button>
      </div>
    </div>
  );
};

export default StocksPage;
