


function TestimonialsDesktop(props){
    return(
        <>
            <div className='relative grid place-items-center overflow-hidden w-full max-w-[px]'>
                <img src={props.image} className='relative top-8 w-full max-w-[70px]' alt="person-avatar" />
                <div className='flex flex-col items-center gap-5 bg-lightorange pt-14 pr-6 pb-10 pl-6'>
                    <h1 className='font-bold text-blue950 text-[15px]'>{props.name}</h1>
                    <p className='text-center text-sm text-greyop50 leading-[1.7]'>{props.testimonial}</p>
                </div>    
            </div>
        
        </>
    )
}

export default TestimonialsDesktop;