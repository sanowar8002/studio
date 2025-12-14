import { useEffect, useState } from "react";
import ScrollReveal from "scrollreveal";

const Hero = () => {
  const [isSidebarVisible, setSidebarVisible] = useState(false);

  const showSidebar = () => {
    setSidebarVisible(!isSidebarVisible);
  };

  useEffect(() => {
    ScrollReveal().reveal(".section-header", {
      origin: "bottom",
      duration: 2000,
      distance: "50px",
    });

    ScrollReveal().reveal(".section-paragraph", {
      origin: "bottom",
      duration: 2000,
      distance: "50px",
      delay: 500,
    });

    ScrollReveal().reveal(".banner-header", {
      origin: "left",
      duration: 2500,
      distance: "90px",
    });

    ScrollReveal().reveal(".banner-paragraph", {
      origin: "left",
      duration: 2500,
      distance: "90px",
      delay: 0,
    });
  }, []);

  return (
    <section id="home" className="h-[90vh] relative">
      {/* Image */}
      <img
        src={`${import.meta.env.BASE_URL}images/banner.jpeg`}
        alt="hero"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Content */}
      <div className="relative z-10 flex items-center h-full px-10 text-white max-w-xl">
        <div>
          <h2 className="banner-header font-Merriweather text-3xl mb-5 ml-12">
            <span className="border-red-600 border-l-8 mr-2"></span>
            CAPTURE YOUR MOMENTS <br />
            <span className="mt-5 ml-32 block">WITH US</span>
          </h2>

          <p className="banner-paragraph font-Merriweather ml-10 text-center">
            <span className="text-red-600 text-lg font-bold">From:</span>{" "}
            professional portraits to magical landscapes, we aim to create a
            timeless experience in every frame. Let us transform your dreams
            into lasting visions that tell your story with authenticity and
            grace. Together, we'll immortalize your journey one perfect shot at
            a time.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
