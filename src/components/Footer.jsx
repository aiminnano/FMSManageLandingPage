import Logo from '../../images/logocustom.svg?react'
import Facebook from '../../images/icon-facebook.svg?react'
import Youtube from '../../images/icon-youtube.svg?react'
import Twitter from '../../images/icon-twitter.svg?react'
import Pinterest from '../../images/icon-pinterest.svg?react'
import Instagram from '../../images/icon-instagram.svg?react'
import { useState } from 'react'

function Footer(){

    const [email, setEmail] = useState('');
    const [error, setError] = useState('');

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const validate = () => {
        if(!email){
            setError('Please enter your email')
        } else if (!emailRegex.test(email)) {
            setError('Please enter a valid email address');
        } else {
            setError('');
        }
    };

    return(
        <>
            <div className='w-full max-w-[1440px] md:m-auto bg-grey950 font-bvpro'>
                <div className='text-white flex flex-col gap-10 md:flex-row items-center pt-12 pb-8 md:place-content-around md:pl-14 md:pr-14 md:pt-14 md:pb-14'>
                    <div className='flex flex-col gap-10 items-end md:order-3'>   
                        <div className='flex flex-col gap-1 w-full max-w-[320px] h-[69px]'>
                            <div className='flex gap-2 w-full'>
                                <input
                                    type="email" 
                                    value={email} 
                                    onChange={(e) => setEmail(e.target.value)} 
                                    onBlur={validate} 
                                    placeholder='Updates in your inbox...' 
                                    className={`w-full rounded-full bg-white text-grey950 text-[13px] pr-7 pl-5 border ${error ? 'border-red-500' : 'border-transparent' }`}
                                />
                                <button type="submit" onClick={validate} className='pt-3 pr-7.5 pb-3 pl-7.5 bg-orange400 rounded-full text-[12px] hover:bg-lightorangebutton cursor-pointer'>GO</button> 
                            </div>
                            {error && <p className='text-red-500 text-[10px] pl-5 mt-1 italic font-light'>Please enter a valid email</p>}
                        </div>
                        
                        <div className='hidden text-gray font-light text-[12px] md:block'>Copyright 2026. All rights Reserved</div>
                    </div> 

                    <div className='flex gap-25 text-sm font-light md:order-2 min-[952px]:gap-50 '>
                        <div className='flex flex-col gap-4'>
                            <div className='cursor-pointer hover:text-orange400'>Home</div>
                            <div className='cursor-pointer hover:text-orange400'>Pricing</div>
                            <div className='cursor-pointer hover:text-orange400'>Products</div>
                            <div className='cursor-pointer hover:text-orange400'>About Us</div>
                        </div>
                        <div className='flex flex-col gap-4'>
                            <div className='cursor-pointer hover:text-orange400'>Careers</div>
                            <div className='cursor-pointer hover:text-orange400'>Community</div>
                            <div className='cursor-pointer hover:text-orange400'>Privacy Policy</div>
                        </div>
                    </div>

                    <div className='flex flex-col items-center gap-12 md:order-1 md:items-start md:gap-20'>
                        <div className='flex gap-9 md:gap-3 md:order-2'>
                            <div className='w-[30px] md:w-[21px]'><Facebook className='hover:text-[#f07252] cursor-pointer' /></div>
                            <div className='w-[30px] md:w-[21px]'><Youtube className='hover:text-[#f07252] cursor-pointer' /></div>
                            <div className='w-[30px] md:w-[21px]'><Twitter className='hover:text-[#f07252] cursor-pointer' /></div>
                            <div className='w-[30px] md:w-[21px]'><Pinterest className='hover:text-[#f07252] cursor-pointer' /></div>
                            <div className='w-[30px] md:w-[21px]'><Instagram className='hover:text-[#f07252] cursor-pointer' /></div>
                        </div>
                        <Logo className='text-white md:order-1'/>
                    </div>

                    <div className='text-gray font-light text-[12px] p-4 md:hidden'>Copyright 2026. All rights Reserved</div>
                </div>
            </div>
        </>
    )
}

export default Footer;