import "./BarraLogo.css"

export const BarraLogo = () => {
  const logos = [
    {
      name: "Visa",
      src: "https://upload.wikimedia.org/wikipedia/commons/4/41/Visa_Logo.png",
    },
    {
      name: "MasterCard",
      src: "https://upload.wikimedia.org/wikipedia/commons/0/04/Mastercard-logo.png",
    },
    {
      name: "American Express",
      src: "https://www.pngarts.com/files/12/American-Express-Logo-PNG-Image.png",
    },
    {
      name: "Skrill",
      src: "https://1000logos.net/wp-content/uploads/2025/10/Skrill-Logo-1-768x432.png",
    },
    {
      name: "Bitcoin",
      src: "https://upload.wikimedia.org/wikipedia/commons/4/46/Bitcoin.svg",
    },
    {
      name: "Ethereum",
      src: "https://images.seeklogo.com/logo-png/30/1/ethereum-logo-png_seeklogo-308497.png",
    },
    {
      name: "Litecoin",
      src: "https://images.seeklogo.com/logo-png/32/1/litecoin-logo-png_seeklogo-320378.png",
    },
  ]

  return (
    <div className="barraLogo-container">
      <div className="barraLogo-logos">
        {logos.map((logo) => (
          <img
            key={logo.name}
            src={logo.src}
            alt={logo.name}
            title={logo.name}
          />
        ))}
      </div>
      <span className="text">and 50+ more</span>
    </div>
  )
}
