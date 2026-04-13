import { useState } from "react";
import { RevealOnScroll } from "./RevealOnScroll";
import emailjs from "emailjs-com";

export const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const SERVICE_ID = import.meta.env.VITE_SERVICE_ID;
  const TEMPLATE_ID = import.meta.env.VITE_TEMPLATE_ID;
  const PUBLIC_KEY = import.meta.env.VITE_PUBLIC_KEY;

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const result = await emailjs.sendForm(
        SERVICE_ID,
        TEMPLATE_ID,
        e.target,
        PUBLIC_KEY,
      );

      alert("Message Sent!");
      setForm({ name: "", email: "", message: "" });
    } catch (error) {
      console.log(error);
      alert("Oops! Something went wrong. Please Try again.");
    }
  };

  return (
    <section
      id="contact"
      className="min-h-screen flex 
        justify-center items-center py-20"
    >
      <RevealOnScroll>
        <div className="px-4 w-150 mx-auto">
          <h2
            className="text-3xl font-bold mb-8 bg-gradient-to-r text-center
                    from-blue-500 to-cyan-400 bg-clip-text text-transparent
                    "
          >
            Get In Touch
          </h2>
          <form
            className="space-y-6"
            onSubmit={handleSubmit}
            autoComplete="off"
          >
            <div className="relative">
              <input
                type="text"
                id="name"
                name="name"
                required
                className="w-full bg-white/5 border border-white/10 
                rounded
                px-4 py-3 text-white transition-colors duration-300  focus:outline-none
                 focus:border-blue-500 focus:bg-blue-500/5
                "
                placeholder="Name... "
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
            </div>
            <div className="relative">
              <input
                type="email"
                id="email"
                name="email"
                required
                className="w-full bg-white/5 border border-white/10 
                rounded 
                px-4 py-3 text-white transition-colors duration-300
                 focus:outline-none focus:border-blue-500 focus:bbg-blue-500/5"
                placeholder="example@gmail.com"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </div>
            <div className="relative">
              <textarea
                id="message"
                name="message"
                required
                rows={5}
                className="w-full bg-white/5 border border-white/10 
                rounded 
                px-4 py-3 text-white transition-colors duration-300
                 focus:outline-none focus:border-blue-500 focus:bbg-blue-500/5"
                placeholder="Your Message..."
                value={form.message}
                onChange={(e) => {
                  setForm({ ...form, message: e.target.value });
                }}
              />
            </div>
            <button
              type="submit"
              className=" relative w-full bg-blue-500 text-white
               py-3 px-6 rounded font-medium transition overflow-hidden
               hover:-translate-y-0.5 hover:shadow-[0_0_18px_rgba(59,130,246,0.8)]"
            >
              Send Message
            </button>
          </form>
        </div>
      </RevealOnScroll>
    </section>
  );
};
