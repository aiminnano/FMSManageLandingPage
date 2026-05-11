import illustration from '../../images/illustration-intro.svg'
import tablet from '../../images/bg-tablet-pattern.svg'

function Hero(){
    return(
        <>
            <div className=" relative z-1 grid md:place-items-center font-bvpro ml-7 mr-7 md:ml-[clamp(6rem,11vw,11rem)] md:mr-[clamp(6rem,10vw,11rem)] mt-25 max-[768px]:mt-11 max-[768px]:h-[705px]">
                <div className="flex max-[768px]:flex-col md:place-content-between items-center">
                    <div className="relative z-1 flex flex-col max-[768px]:order-2 items-center md:items-start gap-2.5 md:gap-[clamp(1.5rem,2.8vw,2rem)] md:w-[46.29%] md:max-w-[520px]">
                        <h1 className='text-[2.35rem] max-[768px]:text-center md:text-[clamp(2.3rem,4.3vw,3rem)] leading-[1.15] font-semibold text-blue950'>Bring everyone together to build better products.</h1>
                        <p className='md:w-full md:max-w-[350px] max-[768px]:text-center max-[768px]:text-[1.05rem] text-greyop50 text-[clamp(.9rem,1.43vw,1rem)]'>Manage makes it simple for software teams to plan day-to-day tasks while keeping the larger team goals in view.</p>
                        <button type="button" className=" pt-4 pr-8 pb-3 pl-8 bg-orange400 text-white text-xs rounded-full shadow-[0px_17px_11px_-8px_rgba(242,95,58,0.3)] hover:bg-orangeop50 cursor-pointer max-[768px]:mt-5">Get Started</button>
                    </div>
                    <div className='relative z-1 max-[768px]:order-1 max-[768px]:mb-3 md:-right-5 max-[376px]:w-[105%] md:w-[53.7%] md:max-w-[580px]'>
                        <img src={illustration} className=' w-full'/>
                    </div>
                    <img src={tablet} className='md:hidden absolute z--2 max-[768px]:-right-52.5 max-[768px]:bottom-0 max-[768px]:max-w-[318px] ' alt="" />
                </div>
            </div>
        </>
    )
}

export default Hero;