import React from 'react'
import Images from './Images'
import Logo1 from '../assets/Logo Wrapper.png'
import Logo2 from '../assets/Logo Wrapper (1).png'
import Logo3 from '../assets/Logo Wrapper (2).png'
import Logo4 from '../assets/Logo Wrapper (3).png'
import Logo5 from '../assets/Logo Wrapper (4).png'
import Logo6 from '../assets/Logo Wrapper (5).png'
import { Container } from 'react-bootstrap'
const Client = () => {
    return (
        <section className='py-[64px]'>
         <Container>
         <div className='text-center'>
            <h1 className='font-bold! text-lg! text-black! pb-[32px]!'>Clients Section</h1>
          </div>
          <div className='flex! items-center! gap-x-[48px]! gap-y-[30px]! justify-center! flex-wrap!'>
           <Images src={Logo1} className="image-hover"/>
           <Images src={Logo2}className="image-hover" />
           <Images src={Logo3} className="image-hover"/>
           <Images src={Logo4} className="image-hover"/>
           <Images src={Logo5} className="image-hover"/>
           <Images src={Logo6} className="image-hover"/>
          </div>
         </Container>
        </section>
    )
}

export default Client