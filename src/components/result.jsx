function Result({amount,fromcur,convert,toCur}) {
    return (
        <p className="bg-[#C38FFF] hover:bg-[#B57EFF] text-black font-medium py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto cursor-pointer flex place-content-center"> {amount} {fromcur} =  {convert.toFixed(2)} {toCur} </p>
    )
}

export default Result