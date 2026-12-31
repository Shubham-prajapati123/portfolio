function Contact() {

    const handleSubmit= async (e)=>{
        e.preventDefault();
        const formdata = new FormData(e.target);

        const res = await fetch("https://api.web3forms.com/submit" ,{
            method:"POST",
            body: formdata,
        });

        if(res.ok){
            alert("Message send successfully");
            e.target.reset();
        }
        else{
            alert("Something wrong! Try again");
        }

    };

    return (
        <div id="contact" className="bg-bg py-26 px-5">
            <h2 className="text-orange-500 text-2xl font-bold">Contact</h2>
            <h1 className="text-white text-4xl mt-3">Let's Work Together</h1>
            <p className="text-white text-2xl mt-3">Have a project in mind or looking for a frontend developer? Let's connect and create somthing amazing.</p>
            <div className="grid grid-cols-2 grid-row-2 w-full h-60 gap-2 mt-5 pb-10 ">
                <a href="mailto:step11935@gmail.com" className="text-white border border-transparent hover:border-orange-500 bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-regular fa-envelope text-2xl text-orange-500"></i>
                    <p className="text-[20px]"> Email</p>
                    <p className="text-[14px]">step1193@gmail.com</p>
                </a>
                <a href="https://www.linkedin.com/in/shubham-prajapati-2a0034396" target="_blank" className="text-white border border-transparent hover:border-orange-500 bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-brands fa-linkedin-in text-2xl text-orange-500"></i> 
                    <p className="text-[20px]">Linkedin</p>
                    <p className="text-[14px]">Connect with me</p>
                </a>
                <a href="https://github.com/Shubham-prajapati123" target="_blank" className="text-white border border-transparent hover:border-orange-500 bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-brands fa-github text-2xl text-orange-500"></i>
                    <p className="text-[20px]"> Github</p>
                    <p className="text-[14px]">Explore my work</p>
                </a>
                <a  href="https://www.google.com/maps/search/?api=1&query=Noida,+India"
  target="_blank" className="text-white border border-transparent hover:border-orange-500 bg-card rounded-2xl px-3 py-3 flex flex-col justify-center">
                    <i class="fa-solid fa-location-dot text-2xl text-orange-500"></i> 
                    <p className="text-[20px]">Location</p>
                    <p className="text-[14px]">India</p>
                </a>
            </div>
            <hr className="bg-white"></hr>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5 pt-5">
                <h2 className="text-white text-2xl">Send me a Message</h2>
                <input type="hidden" name="access_key" value="37e8c42d-135a-4470-a26b-cf8a71f4576c"></input>
                <label htmlFor="name" className="text-white">Name</label>
                <input id="name" type="text" name="name" placeholder="Enter your name" required className="bg-card text-white h-10 px-2 rounded"></input>
                <label htmlFor="email" className="text-white">Email</label>
                <input id="email" type="email" name="email" placeholder="Enter your email" required className="bg-card  text-white h-10 px-2 rounded"></input>
                <label htmlFor="subject"  className="text-white">Subject</label>
                <input id="subject" type="text" name="subject" placeholder="Job opportunity / Project inquiry" required className="bg-card  text-white h-10 px-2 rounded"></input>
                <label htmlFor="message"  className="text-white">Message</label>
                <textarea  id="message" name="message" placeholder="Write your message here..." required className="bg-card h-20 text-white px-2 rounded"></textarea>
                <button type="submit" className="bg-orange-500 text-black font-bold h-10 mt-5 rounded">Send Message</button>
            </form>
        </div>
    )
}

export default Contact;