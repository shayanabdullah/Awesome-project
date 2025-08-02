import Logo from '../assets/logo 2.png'
import Buttons from './Buttons'
import { Container, Nav, Navbar, } from 'react-bootstrap'
import Images from './Images'

const Menu = () => {
  return (
    <section className='max-w-screen!'>
        <Navbar expand="lg" className="bg-white py-[10px]! items-center!">
    <Container>
      <Navbar.Brand href="#home">
        <Images src={Logo} alt="logo" className="h-[90px] hover:translate-y-[-10px] duration-300"/>
      </Navbar.Brand>
      <Navbar.Toggle aria-controls="basic-navbar-nav" />
      <Navbar.Collapse id="basic-navbar-nav">
        <Nav className="ms-auto gap-x-[32px]!">
          <Nav.Link href="#home"  className=' text-lg! text-black! hover:bg-gray-900! hover:text-white! duration-400 rounded-[10px] px-[5px] li'>About</Nav.Link>
          <Nav.Link href="#link"  className=' text-lg! text-black!  hover:bg-gray-900! hover:text-white! duration-400 rounded-[10px] px-[5px] li'>Features</Nav.Link>
          <Nav.Link href="#link " className='text-lg! text-black!  hover:bg-gray-900! hover:text-white! duration-400 rounded-[10px] px-[5px]! li'>Pricing</Nav.Link>
          <Buttons text="GET STARTED"></Buttons>
        </Nav>
      </Navbar.Collapse>
    </Container>
  </Navbar>
  </section>
  )
}

export default Menu