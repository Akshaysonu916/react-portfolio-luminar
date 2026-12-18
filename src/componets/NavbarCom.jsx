import React from 'react'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';



function NavbarCom() {
  return (
    <>
     <Navbar style={{backgroundColor:"rgb(255, 174, 0)"}} expand="md" className='sticky-top' data-bs-theme="">
      <Container>
        <Navbar.Brand href="#home">PORTFOLIO</Navbar.Brand>
          <Nav className="me-auto">
            <Nav.Link href="#home">Home</Nav.Link>
            <Nav.Link href="#about">About</Nav.Link>
            <Nav.Link href="#skills">Skills</Nav.Link>
            <Nav.Link href="#projects">Projects</Nav.Link>
            <Nav.Link href="#contact">Contact</Nav.Link>
          </Nav>
             
      </Container>
    </Navbar>
      </>
  )
}

export default NavbarCom