import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Container from 'react-bootstrap/Container'
import Nav from 'react-bootstrap/Nav'
import Navbar from 'react-bootstrap/Navbar'
import NavDropdown from 'react-bootstrap/NavDropdown'
import Fade from 'react-bootstrap/Fade';
import Portfolios from './Components/Portfolios'

function App() {
  const [HeroScreen, ShowHero] = useState(true)
  const [Fad, setFadeOut] = useState(true)

   const handleClick = () => {
    setFadeOut(false)
    setTimeout(() => {
      ShowHero(false)
    }, 1500)
  }

  return (
    <>
    {HeroScreen ? 
      (<Fade in={Fad}>
          <div className="her-sec" onClick={handleClick} >
          <Container className="text-center">
            <h1>Welcome to my portoflio!</h1>
            <p className="read-the-docs">
              Click to proceed and view more
            </p>
          </Container>  
        </div>
      </Fade>
      )
    :
      (
        <>
        <Navbar fluid expand="lg" data-bs-theme="dark" className="bg-body-tertiary">
          <Container>
            <Navbar.Brand href="#home">Amr-portfolio</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
              <Nav className="me-auto">
                <Nav.Link href="#home">Home</Nav.Link>
                <Nav.Link href="#link">Link</Nav.Link>
                <NavDropdown title="Dropdown" id="basic-nav-dropdown">
                  <NavDropdown.Item href="#action/3.1">Action</NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.2">
                    Another action
                  </NavDropdown.Item>
                  <NavDropdown.Item href="#action/3.3">Something</NavDropdown.Item>
                  <NavDropdown.Divider />
                  <NavDropdown.Item href="#action/3.4">
                    Separated link
                  </NavDropdown.Item>
                </NavDropdown>
              </Nav>
            </Navbar.Collapse>
          </Container>
        </Navbar>
        <Portfolios />

        </>
    )
  }    
    </>
  )
}

export default App
