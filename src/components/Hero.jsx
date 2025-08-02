import React from 'react'
import { Button, Col, Container, Row } from 'react-bootstrap'
import Image from './Images'
import banner from "../assets/banner 2.jpg"
import Buttons from './Buttons'
const Hero = () => {
    return (
        <section className='max-w-screen! '>
             <Container>
             <div className="banner">
                <Row className='py-[87px] gap-y-[50px]! hero-row'>
                    <Col lg={6}>
                   <div className="heading">
                   <h1 className=' header-text font-inter! font-bold! text-[56px]  leading-[120%] pr-[140px] text-black!'>
                    Title Copy Goes Here Be Awesome
                    </h1>
                    <p className='text-lg font-regular! text-[#212121]! leading-[150%] w-[540px] py-[24px] para '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique. Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam libero vitae erat.</p>
                    <Buttons text="GET STARTED"/>
                   </div>
                 
                    </Col>
                    <Col lg={6}>
                    <div className="image w-full">
                        <Image src={banner} className="banner-img"/>
                    </div>
                    </Col>
                </Row>
             </div>
             </Container>
        </section>
    )
}

export default Hero