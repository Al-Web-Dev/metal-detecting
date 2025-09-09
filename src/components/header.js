import * as React from "react"
import { Link } from "gatsby"

const Header = ({ siteTitle }) => (
  <header
    style={{
      margin: `0 auto`,
      padding: `var(--space-4) var(--size-gutter)`,
      display:`flex`,
      justifyContent: `center`,
    }}
  >

          <h1>{siteTitle}</h1>
           <Link to="/" >
              Home
            </Link>
   
  </header>
)

export default Header
