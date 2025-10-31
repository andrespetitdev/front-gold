export const Search = () => {
  return (
    <>
      <div className="searchContainer">
        <div className="dropdown">
          <select className="dropbtn" style={{ marginRight: 10 }}>
            <option value="">Select a game</option>
          </select>
        </div>
        <input type="text" placeholder="Search..." className="searchInput" />
        <div>
          <select className="dropbtn">
            <option value="">Price</option>
          </select>
        </div>
        <div>
          <select
            className="dropbtn"
            style={{ borderLeft: "  solid rgb(59, 225, 154)" }}>
            <option value="">Item Type</option>
          </select>
        </div>
      </div>
    </>
  )
}
