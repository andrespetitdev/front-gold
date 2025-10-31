import { useState, useMemo } from "react"
import "./body.css"
import { Search } from "./search"
import { cards } from "../../assets/data.json"

export const BodyCharacters = ({ click }) => {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const allCards = Array.isArray(cards) ? cards : []

  const totalPages = Math.max(1, Math.ceil(allCards.length / itemsPerPage))

  const currentCards = useMemo(() => {
    const indexOfLast = currentPage * itemsPerPage
    const indexOfFirst = indexOfLast - itemsPerPage
    return allCards.slice(indexOfFirst, indexOfLast)
  }, [allCards, currentPage])

  const goToPage = (page) => {
    const p = Math.min(Math.max(1, page), totalPages)
    setCurrentPage(p)
    const root = document.querySelector(".cardSelectorContainer")
    if (root) root.scrollIntoView({ behavior: "smooth", block: "start" })
  }

  const handlePrev = () => goToPage(currentPage - 1)
  const handleNext = () => goToPage(currentPage + 1)

  const renderPageNumbers = () => {
    const pages = []
    const maxButtons = 7

    if (totalPages <= maxButtons) {
      for (let i = 1; i <= totalPages; i++) pages.push(i)
    } else {
      const left = Math.max(1, currentPage - 2)
      const right = Math.min(totalPages, currentPage + 2)

      pages.push(1)
      if (left > 2) pages.push("left-ellipsis")

      for (let i = left; i <= right; i++) {
        if (i !== 1 && i !== totalPages) pages.push(i)
      }

      if (right < totalPages - 1) pages.push("right-ellipsis")
      if (totalPages !== 1) pages.push(totalPages)
    }

    return pages.map((p, idx) => {
      if (p === "left-ellipsis" || p === "right-ellipsis") {
        return (
          <span key={p + idx} className="ellipsis">
            …
          </span>
        )
      }

      return (
        <button
          key={p}
          className={`pageNumber ${currentPage === p ? "active" : ""}`}
          onClick={() => goToPage(p)}>
          {p}
        </button>
      )
    })
  }

  return (
    <div className="container">
      <div className="header">
        <h1>Condimentum consectetur</h1>
        <Search />
      </div>

      <div className="cardSelectorContainer">
        <p>
          Showing
          {allCards.length === 0 ? 0 : (currentPage - 1) * itemsPerPage + 1}-
          {Math.min(currentPage * itemsPerPage, allCards.length)} of
          {allCards.length}
        </p>

        <div className="cardContainer">
          {currentCards.length === 0 ? (
            <p className="no-results">No hay elementos en esta página.</p>
          ) : (
            currentCards.map((card) => (
              <div className="card" key={card.id ?? Math.random()}>
                <img src={card.image} alt={card.game} />
                <p>{card.game}</p>
                <p>{card.price}</p>
                <button className="detailsbtn">Details</button>
                <button className="addbtn" onClick={click}>
                  Add
                </button>
              </div>
            ))
          )}
        </div>

        <div className="pagination">
          <button
            onClick={handlePrev}
            disabled={currentPage === 1}
            className="navBtn">
            ◀
          </button>

          <div className="pageNumbersWrapper">{renderPageNumbers()}</div>

          <button
            onClick={handleNext}
            disabled={currentPage === totalPages}
            className="navBtn">
            ▶
          </button>
        </div>
      </div>
    </div>
  )
}
