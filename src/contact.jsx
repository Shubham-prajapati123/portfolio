function Contact() {
    return (
        <div id="contact" className="bg-bg py-36 px-5">
            <h2 className="text-orange-500 text-2xl font-bold">Contact</h2>
            <h1 className="text-white text-4xl">Let's Work Together</h1>
            <p className="text-white text-2xl">Have a project in mind or looking for a frontend developer? Let's connect and create somthing amazing.</p>
            <div className="grid grid-cols-2 grid-row-2 w-full h-60 gap-2 mt-5 pb-10 ">
                <div className="text-white bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-regular fa-envelope text-2xl text-orange-500"></i>
                    <p className="text-[20px]"> Email</p>
                    <p className="text-[14px]">step1193@gmail.com</p>
                </div>
                <div className="text-white bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-brands fa-linkedin-in text-2xl text-orange-500"></i> 
                    <p className="text-[20px]">Linkedin</p>
                    <p className="text-[14px]">Connect with me</p>
                </div>
                <div className="text-white bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-brands fa-github text-2xl text-orange-500"></i>
                    <p className="text-[20px]"> Github</p>
                    <p className="text-[14px]">Explore my work</p>
                </div>
                <div className="text-white bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-solid fa-location-dot text-2xl text-orange-500"></i> 
                    <p className="text-[20px]">Location</p>
                    <p className="text-[14px]">India</p>
                </div>
            </div>
            <hr className="bg-white"></hr>

            <div className="flex flex-col gap-5 pt-5">
                <h2 className="text-white text-2xl">Send me a Message</h2>
                <label for="name" className="text-white">Name</label>
                <input id="name" type="text" placeholder="Enter your name" className="bg-card text-white h-10 px-2 rounded"></input>
                <label for="email" className="text-white">Email</label>
                <input id="email" type="email" placeholder="Enter your email" className="bg-card  text-white h-10 px-2 rounded"></input>
                <label for="subject"  className="text-white">Subject</label>
                <input id="subject" type="text" placeholder="Job opporunity / Project inquiry" className="bg-card  text-white h-10 px-2 rounded"></input>
                <label for="message"  className="text-white">Message</label>
                <input  id="message" type="text" placeholder="Write your message here..." className="bg-card  text-white h-10 px-2 rounded"></input>
                <button className="bg-orange-500 text-black font-bold h-10 mt-5 rounded">Send Message</button>
            </div>
        </div>
    )
}

export default Contact;