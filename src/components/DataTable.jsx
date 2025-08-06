const DataTable = ({ data }) => {
  if (!data.length) {
    return (
      <div className="alert alert-info text-center mt-4" role="alert">
        Jadval uchun ma'lumot topilmadi.
      </div>
    );
  }

  const columns = Object.keys(data[0]);

  return (
    <div className="table-responsive mt-4">
      <table className="table table-striped table-bordered table-hover align-middle">
        <thead className="table-primary">
          <tr>
            {columns.map((col) => (
              <th key={col} scope="col" className="text-nowrap text-center">
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.map((row, idx) => (
            <tr key={idx}>
              {columns.map((col) => (
                <td key={col} className="text-nowrap small text-center">
                  {row[col]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTable;
