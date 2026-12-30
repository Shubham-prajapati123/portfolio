function About() {
    return (
        <div id="about" className="bg-bg w-full py-36 px-10 ">
            <p className="text-orange-500 text-2xl font-bold">A LITTLE ABOUT ME</p>
            <h1 className="text-white text-4xl mt-3">Curious mind. Builder's mindset.</h1>
            <p className="text-white mt-3 text-2xl">I'm focused on strengthening my fundamentals and growing into a confident software developer.</p>

            <div className="w-full  flex flex-col md:grid md:grid-cols-[0.4fr_0.6fr] gap-10 mt-10">
                <div className="bg-card text-white  py-6 px-6 rounded-2xl min-w-0">
                    <strong className="text-orange-500 block text-6xl">01</strong>
                    One step at a time — learning through practice and projects.
                </div>
                <p className="text-white text-2xl min-w-0">I'm pursuing a B.Tech in Computer Science and
                    Engineering, with a growing interest in web development. I like understanding how things work, solving problems, and creating interfaces that feel
                    simple and intuitive. My current focus is improving my front-end development skills, building practical projects, and preparing for software engineering opportunities.</p>
            </div>
        </div>
    )
}

export default About;