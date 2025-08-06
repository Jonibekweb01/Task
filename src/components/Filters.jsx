const Filters = ({ filters, setFilters }) => {
  return (
    <form className="row g-3 align-items-end mb-4">
      <div className="col-sm-6 col-md-3">
        <label htmlFor="dateFrom" className="form-label">
          Sana (dan)
        </label>
        <input
          type="date"
          id="dateFrom"
          className="form-control"
          value={filters.dateFrom}
          onChange={(e) => setFilters({ ...filters, dateFrom: e.target.value })}
        />
      </div>
      <div className="col-sm-6 col-md-3">
        <label htmlFor="dateTo" className="form-label">
          Sana (gacha)
        </label>
        <input
          type="date"
          id="dateTo"
          className="form-control"
          value={filters.dateTo}
          onChange={(e) => setFilters({ ...filters, dateTo: e.target.value })}
        />
      </div>
    </form>
  );
};

export default Filters;
