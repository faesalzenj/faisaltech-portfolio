import { useEffect } from "react";
export const MobileMenu = ({ menuOpen, setMenuOpen }) => {
  useEffect(() => {
    function handleResize() {
      if (window.innerWidth >= 768) {
        // لو الشاشة ≥ md نغلق المينو
        setMenuOpen(false);
      }
    }

    window.addEventListener("resize", handleResize);

    // نفذ مرة أولى عند تحميل الصفحة
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <div
      className={`fixed top-0 left-0  w-full bg-[rgba(10,10,10,0.8)]
        z-40 flex flex-col items-center justify-center 
        transition-all duration-300 ease-in-out md:hidden
        ${
          menuOpen
            ? "h-screen opacity-100 pointer-events-auto"
            : "h-0 opacity-0 pointer-events-none"
        } `}
    >
      <button
        className="absolute top-6 right-6 text-white text-3xl
        focus:outline-none cursor-pointer "
        onClick={() => {
          setMenuOpen(false);
        }}
        aria-label="Close Menu"
      >
        &times;
      </button>
      {/* غير ضروري اضافة ترانزليت Y لانو الهايت داخل بل انيميشن */}
      {links.map((link) => {
        return (
          <a
            key={link.name}
            href={link.href}
            className={`text-2xl text-white font-semibold my-4 transform 
          transition-transform duration-300 
           ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 "}`}
            onClick={() => {
              setMenuOpen(false);
            }}
          >
            {link.name}
          </a>
        );
      })}
      {/* <a
        href="#home"
        className={`text-2xl text-white font-semibold my-4 transform 
          transition-transform duration-300 
           ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 "}`}
        onClick={() => {
          setMenuOpen(false);
        }}
      >
        Home
      </a>
      <a
        href="#about"
        className={`text-2xl text-white font-semibold my-4 transform
           transition-transform duration-300
           ${
             menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 "
           }`}
        onClick={() => {
          setMenuOpen(false);
        }}
      >
        About
      </a>
      <a
        href="#projects"
        className={`text-2xl text-white font-semibold my-4
           transform transition-transform duration-300
          ${
            menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
          }`}
        onClick={() => {
          setMenuOpen(false);
        }}
      >
        Projects
      </a>
      <a
        href="#contact"
        className={`text-2xl text-white font-semibold my-4 transform
           transition-transform duration-300
          ${menuOpen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5 "}`}
        onClick={() => {
          setMenuOpen(false);
        }}
      >
        Contact
      </a> */}
    </div>
  );
};

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];
