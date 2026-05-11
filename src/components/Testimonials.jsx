import { useState } from 'react'
import testimony from '../testimony';
import TestimonialsDesktop from './TestimonialsDesktop';

function CreateTestimony(infos){
    return(
        <>
            <TestimonialsDesktop
                key={infos.id}
                image={infos.image}
                name={infos.name}
                testimonial={infos.testimonial}
            />
        </>
    )
}

function Testimonials(){

    const [current, setCurrent] = useState(0);

    return (
        <>
            <div className='grid place-items-center md:mb-35'>
                <div className='flex items-center gap-10 max-[768px]:hidden'>
                    {testimony.map(CreateTestimony)}
                </div>


                <div className='md:hidden relative grid place-items-center overflow-hidden'>
                    <img src={testimony[current].image} className='relative top-8 w-full max-w-[70px]' alt="person-avatar" />
                    <div className='flex flex-col items-center gap-5 bg-lightorange pt-14 pr-6 pb-10 pl-6 pointer-cursor'>
                        <h1 className='font-bold text-blue950 text-[15px]'>{testimony[current].name}</h1>
                        <p className='text-center text-sm text-greyop50 leading-[1.7]'>{testimony[current].testimonial}</p>
                    </div>    
                </div>
                
                <div className='md:hidden flex gap-1 mt-8 '>
                    {testimony.map((_, index) => (
                        <button
                            key={index}
                            type='button'
                            onClick={() => setCurrent(index)}
                            className={`w-2 h-2 rounded-full transition-color duration-300 ${
                                current === index ? 'bg-orange400' : 'border border-orange400'
                            }`}
                            
                        />
                    ))}
                </div>
                <div className='h-[70px] mt-12'>   
                    <button type='button' className=' pt-4 pr-9 pb-3 pl-9 bg-orange400 text-white text-xs rounded-full shadow-[0px_17px_11px_-8px_rgba(242,95,58,0.3)] hover:bg-orangeop50 cursor-pointer'>Get Started</button>
                </div>
            </div>
        </>
    )

}

export default Testimonials;