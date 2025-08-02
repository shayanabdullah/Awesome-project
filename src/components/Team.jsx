import React from 'react'
import { Card, Col, Container, Row } from 'react-bootstrap'
import Image from './Images'
import CardImg from '../assets/card-1.png'
import CardImg2 from '../assets/card-2.png'
import CardImg3 from '../assets/card-3.png'
const Team = () => {
    return (
        <section className='py-[64px] '>
            <Container>
                <div className='text-center'>
                    <h1 className='font-bold! text-[32px]! text-black! pb-[16px]'>
                        Team section
                    </h1>
                    <div className='flex! flex-column! justify-center! pb-[64px]! '>
                        <p className='font-regular! text-[16px]! tetx-black! w-[530px]! '>Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse tincidunt sagittis eros. Quisque quis euismod lorem.</p>
                    </div>
                </div>
                <Row className='gap-x-[156px]! gap-y-[40px]! items-center '>
                    <Col lg={3}>
                    <div className='flex! flex!-col justify-center! text-center!'>
                    <Card className='border-none! max-w-max! '>
                            <div className='text-center! flex! justify-center!'>
                                <Image src={CardImg} className="w-[270px]! " />
                            </div>
                            <Card.Body className='flex! flex-col! justify-center!'>
                                <Card.Title className='text-center text-black! font-bold! text-[20px]! '>Ethan Blake</Card.Title>
                                <Card.Title className='text-center text-black! text-lg! font-regular! '>Frontend Developer</Card.Title>
                                <div className='flex! justify-center!'>
                                    <Card.Text className=' text-center! text-[16px]! font-regular! text-black! w-[345px]! '>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                                    </Card.Text>
                                </div>

                            </Card.Body>
                        </Card>
                    </div>
                      
                    </Col>
                    <Col lg={3}>
                        <div className='flex! flex!-col justify-center! text-center!'>
                        <Card className='border-none! max-w-max!'>
                            <div className='text-center! flex! justify-center!'>
                                <Image src={CardImg2} className="w-[270px]! " />
                            </div>
                            <Card.Body className='flex! flex-col! justify-center!'>
                                <Card.Title className='text-center text-black! font-bold! text-[20px]! '>Aria Collins</Card.Title>
                                <Card.Title className='text-center text-black! text-lg! font-regular! '>UI/UX Designer</Card.Title>
                                <div className='flex! justify-center!'>
                                    <Card.Text className=' text-center! text-[16px]! font-regular! text-black! w-[345px]! '>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                                    </Card.Text>
                                </div>

                            </Card.Body>
                        </Card>
                        </div>
                    </Col>
                    <Col lg={3}>
                        <div className='flex! flex!-col justify-center! text-center!'>
                        <Card className='max-w-max!'>
                            <div className='text-center! flex! justify-center!'>
                                <Image src={CardImg3} className="w-[270px]! " />
                            </div>
                            <Card.Body className='flex! flex-col! justify-center!'>
                                <Card.Title className='text-center text-black! font-bold! text-[20px]! '>Alex Morgan</Card.Title>
                                <Card.Title className='text-center text-black! text-lg! font-regular! '> Full Stack Engineer</Card.Title>
                                <div className='flex! justify-center!'>
                                    <Card.Text className=' text-center! text-[16px]! font-regular! text-black! w-[345px]! '>
                                    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Suspendisse varius enim in eros elementum tristique.
                                    </Card.Text>
                                </div>

                            </Card.Body>
                        </Card>
                        </div>
                    </Col>
                </Row>
            </Container>
        </section>
    )
}

export default Team