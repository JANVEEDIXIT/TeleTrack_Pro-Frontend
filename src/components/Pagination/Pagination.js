import "./pagination.modal.scss";

export default function Pagination({
  currentPage,
  setCurrentPage,
  totalPageCount,
  totalCount,
}) {
  const handlePrev = () => {
    if (currentPage > 0) {
      setCurrentPage((prev) => prev - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPageCount) {
      setCurrentPage((prev) => prev + 1);
    }
  };

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  const start = (currentPage - 1) * 10 + 1;
  const end = Math.min(currentPage * 10, totalCount);

  const generatePageNumbers = () => {
    const pages = [];
    for (let i = 1; i <= totalPageCount; i++) {
      pages.push(
        <span className="pg-num" onClick={() => handlePageChange(i)}>
          {i}
        </span>
      );
    }
    return pages;
  };

  return (
    <>
      <div className="pg-container">
        <p className="pg-text">
          Showing {start} to {end} of {totalCount} results
        </p>
        <div className="pg-box">
          <button className="pg-prev-btn" onClick={handlePrev}>
            {"<"}
          </button>
          {generatePageNumbers()}
          <button className="pg-next-btn" onClick={handleNext}>
            {">"}
          </button>
        </div>
      </div>
    </>
  );
}
