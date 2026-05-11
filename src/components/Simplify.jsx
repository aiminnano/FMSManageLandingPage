import simplifymobile from '../../images/bg-simplify-section-mobile.svg'
import simplifydesktop from '../../images/bg-simplify-section-desktop.svg'

function Simplify(){
    return(
        <>
            <div className="relative grid place-items-center bg-orange400 w-full max-w-[1440px] md:m-auto overflow-hidden">
                <div className="flex flex-col md:flex-row md:place-content-between gap-5 items-center justify-center pt-23 pr-8 pb-23 pl-8 w-full md:pt-12 md:pr-40 md:pb-12 md:pl-40">
                    <div className="text-white text-[40px] font-semibold text-center md:text-start leading-[1.22] w-full max-w-[500px]">Simplify how your team works today.</div>
                    <button type='button' className='relative z-5 font-bold pt-3 pr-9 pb-3 pl-9 bg-white text-orange400 text-xs rounded-full shadow-[0px_17px_11px_-8px_rgba(242,95,58,0.3)] hover:text-orangeop50 cursor-pointer'>Get Started</button>
                </div>
                <img src={simplifymobile} className='absolute left-0 md:hidden' alt="pattern-mobile" />
                <img src={simplifydesktop} className='absolute left-61 bottom-0' alt="pattern-desktop" />
            </div>
        </>
    )
}

export default Simplify;