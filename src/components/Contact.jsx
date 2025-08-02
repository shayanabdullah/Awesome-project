import React from 'react'
import { Container } from 'react-bootstrap'
import Buttons from './Buttons'

const Contact = () => {
    return (
        <section className='py-[64px]!'>
            <Container>
                <div className='flex! flex-col! justify-center! items-center  pb-[40px]!'>
                    <h2 className='font-bold! text-[32px]! tect-black! pb-[16px]!'>
                        Get in touch
                    </h2>
                    <p className='font-regular! text-lg! text-black! '>
                        Let us know how we can help
                    </p>
                </div>
                <div className="all-inputs flex! flex-col! justify-center! items-center!">
                    <div className='w-[500px] input-box'>
                        <div className='input-hover !'>
                            <h3 className='font-regular! text-[14px]! text-black! pb-2! m-[0px]!'>Name :</h3>
                            <input type="text" required placeholder='Your full name' className='mb-4! py-[11px]! pl-[12px]! placeholder:text-[#979797]! border! border-black! border-solid! w-full ' />
                        </div>

                        <div className='input-hover'>
                            <h3 className='font-regular! text-[14px]! text-black! pb-2! m-[0px]!'>Email :</h3>
                            <input type="email" required placeholder='me@company.com' className='mb-[16px]! py-[11px]! pl-[12px]! placeholder:text-[#979797]! border! border-black! border-solid! w-full ' />
                        </div>
                        <div className='input-hover'>
                            <h3 className='font-regular! text-[14px]! text-black! pb-[8px]! m-[0px]!'>Message :</h3>
                            <input type="text" required placeholder='Your message...' className=' pl-[12px]!  pt-[12px]! placeholder:text-[#979797]! border! border-black! border-solid! w-full pb-[68px]! ' />
                        </div>
                        <Buttons text="Send message" className="font-medium! text-[12px]! w-full! mt-[16px]!" />
                    </div>

                </div>

            </Container>

        </section>
    )
}

export default Contact