function List(props){
    return(
        <>
            <div className="relative z-1 flex flex-col items-start w-full max-w-[340px] gap-3 md:w-full md:max-w-[580px]">
                <div className="relative  flex w-[105%] ">
                    <div className="relative text-white rounded-full bg-orange400 pl-6 pt-2 pr-6 pb-2 text-sm">{props.listNum}</div>
                    <div className="relative flex items-center text-blue950 bg-orangeop25 w-full pl-8 -left-5 font-extrabold text-blue950 text-sm md:text-[15px] md:left-0 md:bg-transparent md:pl-6">{props.listTitle}</div>
                </div>
                <p className=" text-sm leading-[1.9] text-greyop50 md:pl-22 md:leading-[1.7] md:w-full md:max-w-[510px] md:text-[15px]">{props.listDesc}</p>
            </div>
        </>
    )
}

export default List;