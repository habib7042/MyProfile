import React from 'react';
import Logo from "../../assets/logo.png"
//Component
import Navbar from 'react-bootstrap/Navbar';
import Nav from 'react-bootstrap/Nav';
import styled from "styled-components";

export const MyNavbar = styled(Navbar)`
    .logo {
        height: 80;
        width: 150px;
    }
    .nav-theme {
        background: #05396B;
        color: white;
        font-size: 20px;
    }

    .mr-auto{
        color:white;
        text-transform: uppercase;
    }
    .animate-navbar {
        box-shadow: 1px 1px 1px #222;
        animation: moveDown 0.5s ease-in-out;
    }
    @keyframes moveDown {
        from {
            transform: translateY(-5rem);
        }
        to {
            transform: translateY(0rem);
        }
    }
`;


const NavbarComponent = () => {
    return (
        <div>
            <MyNavbar
            fixed ="top"
            variant ="dark"
            expand ="md"
            className= "animate-navbar nav-theme justify-content-between"
            >
                <div>
                    <Navbar.Brand href ="#home">
                        <img src={Logo} className="logo" alt ="logo"/>
                    </Navbar.Brand>
                </div>
                <div>
                    <Navbar.Toggle aria-controls ="basic-navbar-nav"/>
                    <Navbar.Collapse id = "basic-navbar-nav">
                        <Nav className= "mr-auto">
                            <Nav.Link className='nav-style' href = "#home">Home</Nav.Link>
                            <Nav.Link href = "#about">About</Nav.Link>
                            <Nav.Link href = "#skills">Skills</Nav.Link>
                            <Nav.Link href = "#experience">Experience</Nav.Link>
                            <Nav.Link href = "#contact">Contact</Nav.Link>
                        </Nav>
                    </Navbar.Collapse>
                </div>

            </MyNavbar>
        </div>
    )
}

export default NavbarComponent;
