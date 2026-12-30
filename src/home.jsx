import photo from "./assets/photo.jpeg"

function Home() {
    return (

        <div id="home" className="flex  flex-col md:flex-row w-full bg-bg text-white py-36 md:py-36 px-10  place-items-center">

            <div className="min-w-0">
                <h1 className="text-4xl md:text-5xl">Hi, My name is <strong className="text-orange-500">Shubham Prajapati</strong> and I am passionate Web Developer.</h1>
                <div className="flex my-10 gap-4">
                    <button className="bg-orange-500 text-white rounded-[6px] py-2 px-4 hover:opacity-80"><i class="fa-solid fa-download"></i> Download cv</button>
                    <a href="https://github.com/Shubham-prajapati123" target="_blank" className="border-2 border-white rounded-[6px] py-2 px-4"><i class="fa-brands fa-github"></i> Github</a>
                </div>
            </div>

            <div className="flex w-full h-full justify-center items-center px-5 min-w-0 ">
                <img src={photo} className="rounded-4xl w-full h-full md:w-4/5 md:h-4/5 object-cover"></img>
            </div>

        </div>
    )
}

export default Home;