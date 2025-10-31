export const StarsRating = ({
  total = 5,
  color = "#46a78a",
  starColor = "#ffffff",
  size = "20px",
}) => {
  return (
    <div className="stars" style={{ display: "flex", gap: "2px" }}>
      {Array.from({ length: total }).map((_, index) => (
        <span
          key={index}
          style={{
            background: color,
            color: starColor,
            fontSize: size,
          }}>
          ★
        </span>
      ))}
    </div>
  )
}
