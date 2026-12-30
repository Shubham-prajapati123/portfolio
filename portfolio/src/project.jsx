function Project() {
    return (
        <div id="project" className="bg-bg py-36 px-10">
            <h2 className="text-orange-500 text-2xl font-bold">SELECTED WORK</h2>
            <h1 className="text-white text-5xl mt-3">Projects</h1>
            <p className="text-white text-2xl mt-3">Add your real projects here as you complete them. These cards are ready 
                for your project titles, descriptions and repository links.
            </p>
            <div className="flex flex-col md:grid md:grid-cols-3 text-white gap-5 mt-5">
                <div className="bg-card h-45 rounded-2xl px-5 py-5 text-orange-500">project1</div>
                <div className="bg-card h-45 rounded-2xl px-5 py-5 text-orange-500">project1</div>
                <div className="bg-card h-45 rounded-2xl px-5 py-5 text-orange-500">project1</div>
            </div>
        </div>
    )
}

export default Project;