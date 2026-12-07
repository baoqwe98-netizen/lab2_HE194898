import React from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import logo from '../lab2_datas/movies.png';

function Header() {
  return (
    <Navbar expand="lg" bg="dark" data-bs-theme="dark" sticky="top">
      <Container>
        <Navbar.Brand href="#home" className="d-flex align-items-center fw-bold">
          <img
            src={logo}
            alt="HaiPT Cinema Logo"
            width="35"
            height="35"
            className="d-inline-block align-top me-2 rounded"
          />
          BaoHQ CINEMA
        </Navbar.Brand>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto">
            <Nav.Link href="#movies">Movies</Nav.Link>
            <Nav.Link href="#now-showing">Now Showing</Nav.Link>
            <Nav.Link href="#coming-soon">Coming Soon</Nav.Link>
          </Nav>
          <Nav>
            <Nav.Link href="#mytickets" className="btn btn-outline-warning text-warning px-3">
              My Tickets
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default Header;