import { RevealOnScroll } from "./RevealOnScroll";
export const Home = () => {
  return (
    <section
      id="home"
      className=" relative min-h-screen 
        flex items-center justify-center  "
    >
      <RevealOnScroll>
        <div className="text-center z-10 px-4">
          <h1
            className="text-5xl md:text-7xl font-bold mb-6 
        bg-gradient-to-r from-blue-500 to-cyan-400
         bg-clip-text text-transparent
         leading-tight"
          >
            Hi, I'm Faisal Tech
          </h1>
          <p className="text-gray-400 text-lg mb-8 max-w-lg mx-auto">
            im a full-stack developer who loves crafting clean, scalable web
            applications. My goal is to build solutions that offer both
            exceptional performance and a delightful user experience.
          </p>
          <div className="flex justify-center space-x-4">
            <a
              href="#projects"
              className="bg-blue-500 text-white py-3 px-6 
          rounded font-medium relative transition overflow-hidden 
          hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(59,130,246,0.8)]"
            >
              View projects
            </a>
            <a
              href="#contact"
              className="border border-blue-500/50 py-3 px-6 rounded font-medium
            transition-all duration-200 hover:bg-blue-500/12

          hover:-translate-y-0.5 hover:shadow-[0_0_25px_rgba(59,130,246,0.5)]"
            >
              Contact Me
            </a>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};
