
function ErrorDisplay({ error }) {
    return (
        <>
            <p className=" bg-[#FF4D4D] text-white py-3 px-6 rounded-md transition-colors duration-200 w-full sm:w-auto cursor-pointer flex place-content-center mt-4"> {error} </p>
        </>
    )
}

export default ErrorDisplay