import { useState } from "react"
import { InfoMenu } from "../infoMenu/InfoMenu"
import "./index.css"

const Barra = ({ contador }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const handleToggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <div className="barra">
      <div className="barra-content">
        <div className="menu-button" onClick={handleToggleMenu}>
          ☰
        </div>

        <div className={`select-container ${isMenuOpen ? "hidden" : ""}`}>
          <InfoMenu Counter={contador} />
        </div>
      </div>

      <div className={`menu-desplegable ${isMenuOpen ? "abierto" : ""}`}>
        <InfoMenu />
      </div>
    </div>
  )
}
export default Barra
