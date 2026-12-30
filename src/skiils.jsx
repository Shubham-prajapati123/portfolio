function Skill(){
    return(
        <div id="skill" className="bg-bg  w-full  px-10  py-36">
            <p className="text-orange-500 text-2xl font-bold">WHAT I'M LEARNING</p>
            <h1 className="text-white text-5xl mt-3">Skills & technologies</h1>
            <p className="text-white text-2xl mt-3">My current learning toolkit. I'll keep adding technologies as I gain experience.</p>
            <div className="flex flex-col md:grid md:grid-cols-4 gap-10 bg-bg mt-5">
                <div className="text-white bg-card rounded-2xl px-5 py-5 border border-transparent hover:border-orange-500">
                    <strong className="text-orange-500"><i class="fa-brands fa-html5"></i> HTML5</strong>
                    <p>Semantic page structure</p>
                </div>
                <div className="text-white bg-card rounded-2xl px-5 py-5 border border-transparent hover:border-orange-500">
                    <strong className="text-orange-500"><i class="fa-brands fa-css3-alt"></i> CSS3</strong>
                    <p>Layouts & responsive design</p>
                </div>
                <div className="text-white bg-card rounded-2xl px-5 py-5 border border-transparent hover:border-orange-500">
                    <strong className="text-orange-500"><i class="fa-brands fa-square-js"></i> JAVASCRIPT</strong>
                    <p>Interactive web experiences</p>
                </div>
                <div className="text-white bg-card rounded-2xl px-5 py-5 border border-transparent hover:border-orange-500">
                    <strong className="text-orange-500"><i class="fa-brands fa-react"></i> REACT</strong>
                    <p>Learning by building</p>
                </div>
            </div>
        </div>
    )
}

export default Skill;