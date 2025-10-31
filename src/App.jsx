import { useState } from "react"

import Barra from "./components/menu"
import { BodyCharacters } from "./components/groups/BodyCharacters"
import { BarraLogo } from "./components/BarraLogo/BarraLogo"
import { Footer } from "./components/Footer/Footer"
function App() {
  const [counter, setCounter] = useState(0)

  const handleAddCounter = () => {
    setCounter((prev) => prev + 1)
  }
  return (
    <>
      <Barra contador={counter} />
      <BodyCharacters click={handleAddCounter} />
      <BarraLogo />
      <Footer />
    </>
  )
}

export default App
