import lists from '../lists.js'
import List from '../components/List'
import tablet from '../../images/bg-tablet-pattern.svg'
import Testimonials from './Testimonials.jsx'


function CreateLists(info){
    return(
        <List
        key = {info.id}
        listNum = {info.number}
        listTitle = {info.title}
        listDesc = {info.description}
         />
    )
}

function Features(){


    return(
        <>
        <div className='grid place-items-center'>
            <div className="relative z-1 grid place-items-center font-bvpro m-auto w-full max-w-[340px] md:w-full md:max-w-[1440px] md:ml-[clamp(6rem,11vw,11rem)] md:mr-[clamp(6rem,10vw,11rem)] mt-25 max-[375px]:mt-0 overflow-hidden">
                <div className='flex flex-col items-center max-[768px]:gap-14 md:flex-row md:items-start md:gap-18 w-full md:w-full md:max-w-[1100px]' >
                    <div className="relative z-1 flex flex-col gap-4 text-center w-full max-w-[320px] md:max-w-[503px] md:text-start ">
                        <h1 className="font-extrabold text-3xl leading-[1.5] text-blue950 md:leading-[1.15] md:text-[2.18rem]">What's different about Manage?</h1>
                        <p className="text-greyop50 text-sm leading-[2] md:leading-[1.8] md:w-full md:max-w-[350px] md:text-base">Manage provides all the functionality your team needs, without the complexity. Our software is tailor-made for modern digital products teams.</p>
                    </div>

                    <div className='flex flex-col gap-12 '>
                        {lists.map(CreateLists)}
                    </div>
                    <img src={tablet} className='absolute z--1 -left-118 top-68' alt="" />
                </div>

                <div className='flex flex-col items-center mt-14 md:mt-35'>
                    <div className='text-[30px] font-bold text-blue950 mb-8 md:text-[36px]'>What they've said</div>
                    <Testimonials />
                    
                </div>    
            </div>
        </div>    
        </>
    )
}

export default Features;