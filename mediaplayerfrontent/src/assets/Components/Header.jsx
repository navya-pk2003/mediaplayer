import React from 'react'
import Container from 'react-bootstrap/Container';
import Navbar from 'react-bootstrap/Navbar';

function Header() {
  return (
    <>
    <Navbar expand="lg" className=" bg-danger">
      <Container>
        <Navbar.Brand className='fw-bold text-white ' href="#home"  style={{fontFamily:'Momo Signature", cursive'}}>  <i class="fa-solid fa-photo-film m-2" ></i>
Meida Player
        </Navbar.Brand>
      </Container>

    </Navbar>
    </>
  )
}

export default Header