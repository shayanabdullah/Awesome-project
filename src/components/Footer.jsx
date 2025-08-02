import React from 'react'
import { Col, Container, Row } from 'react-bootstrap'
import Logo from "../assets/logo 2.png"
import Images from "./Images"

const Footer = () => {
    return (
        <section className='py-[64px] bg-[#F0F6FF]! footer'>
            <Container className=' flex ! justify-center!  items-center! flex-col!'>
                <div className='w-[960px] flex! flex-wrap! pb-[40px]! footer-box'>

                    <div className='w-[37%] pr-[40px] logo-box'>
                        <Images src={Logo} className="w-[35%] logo" />
                    </div>
                    <div className='footer-all flex flex-col '>
                        <div className="header flex! gap-x-[70px] max-h-max! flex-wrap! footer-header">
                            <h2 className='font-bold! text-[14px]! text-black! pb-[16px]!  inline-block! com-text'>COMPANY</h2>
                            <h2 className='font-bold! text-[14px]! text-black! pb-[16px]! inline-block! pr-[57px] re-text'>RESOURCES</h2>
                            <h2 className='font-bold! text-[14px]! text-black!  inline-block!'>ABOUT</h2>
                        </div>
                        <div className='column flex! all-info'>
                            <div className="company mr-[50px] lg:w-[90px] ">

                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]! '>How it works</p>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Pricing</p>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Demo</p>

                            </div>
                            <div className='resources mr-[32px] lg:w-[180px] '>

                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Blog post name goes here</p>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Blog post name goes here</p>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Blog post name goes here</p>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>See all resources</p>
                            </div>
                            <div className='about pr-[32px] text-box'>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Terms & Conditions</p>
                                <p className='font-regular! text-[14px]! text-[#212121]! pb-[8px]! mb-[0px]!'>Privacy Policy</p>
                            </div>
                        </div>
                    </div>

                </div>
                <div className='text-center!'>
                    <h3 className='font-regular! text-[14px]! text-[#333333]! py-[16px]! cursor-pointer!'>Copyright © 2025 Shayan Abdullah</h3>
                </div>
            </Container>
        </section>
    )
}

export default Footer