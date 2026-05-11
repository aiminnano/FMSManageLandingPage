import Tablet from '../../images/bg-tablet-pattern.svg?react'
import logo from '../../images/logo.svg'
import Hero from './Hero';
import hamburger from '../../images/icon-hamburger.svg'
import close from '../../images/icon-close.svg'
import { useState } from 'react'

function Header(){

    const [isOpen, setIsOpen] = useState(false);

    return(
        <>
            <div className="grid place-items-center box-border">
                <div className="relative box-border w-full max-w-[1440px] overflow-hidden max-[768px]:h-[875px] max-[375px]:h-[799px]">
                    <Tablet className=' absolute z--2 -right-35.5 -top-40 max-[768px]:w-[450px] max-[768px]:-right-33 max-[768px]:-top-77 ' />
                    <header className='relative z-2 flex items-center justify-between ml-7 mr-7 md:ml-0 md:mr-0 md:place-content-evenly pt-8 md:pt-15 font-bvpro font-mediumn h-full max-h-[54px]'>
                        <img src={logo} className='max-[768px]:w-full max-[768px]:max-w-[106px]' />
                        <div className='hidden md:flex gap-10 text-sm '>
                            <div className='hover:text-greyop50 cursor-pointer'>Pricing</div>
                            <div className='hover:text-greyop50 cursor-pointer'>Product</div>
                            <div className='hover:text-greyop50 cursor-pointer'>About Us</div>
                            <div className='hover:text-greyop50 cursor-pointer'>Careers</div>
                            <div className='hover:text-greyop50 cursor-pointer'>Community</div>
                        </div>
                        <button type='button' className='hidden md:block pt-4 pr-9 pb-3 pl-9 bg-orange400 text-white text-xs rounded-full shadow-[0px_17px_11px_-8px_rgba(242,95,58,0.3)] hover:bg-orangeop50 cursor-pointer'>Get Started</button>
                        
                        <div className=' md:hidden flex flex-col items-end gap-10'>
                            <img src={hamburger} className={`${isOpen ? 'hidden' : 'block'} md:hidden`} onClick={() => setIsOpen(!isOpen)} alt="hamburger-button-icon" />
                            <img src={close} className={`${isOpen ? 'block': 'hidden'} relative z-2 `} onClick={() => setIsOpen(!isOpen)} alt="close-button-icon" />
                            <div className={`${isOpen ? 'fixed' : 'hidden'} top-0 right-0 z-1 w-full h-full bg-linear-to-b from-[#fafafa]/30 to-[#1d1e25]/60`}></div>
                            <div className={`${isOpen ? 'block' : 'hidden'} absolute z-2 top-20 flex flex-col gap-5 pt-10 pb-10 rounded-sm md:hidden items-center justify-center bg-white w-full font-semibold text-blue950`}>
                                <div>Pricing</div>
                                <div>Product</div>
                                <div>About Us</div>
                                <div>Careers</div>
                                <div>Community</div>
                            </div>   
                        </div>    
                    </header>
                    <Hero />
                </div>
            </div>
        </>
    )
}

export default Header;