import React from "react";

const About = () => {
  return (
    <section id="about" className="hero bg-base-200 py-16">
      <div className="hero-content flex-col lg:flex-row gap-10 max-w-6xl px-4">
        
        <div
          style={{
            backgroundImage:
              "url(https://img.daisyui.com/images/stock/photo-1507358522600-9f71e620c44e.webp)",
          }}
          className="w-full max-w-md rounded-2xl shadow-lg object-cover h-[360px]"
        ></div>

        <div className="space-y-5">
          <div className="badge badge-primary badge-outline">About Us</div>
          <h2 className="text-3xl md:text-4xl font-bold leading-tight">
            Building fast, accessible web experiences
          </h2>
          <p className="text-base-content/80 leading-relaxed">
            We turn complex ideas into clean, responsive interfaces with clear
            structure and reliable performance across every screen size.
          </p>

          <div className="stats stats-vertical sm:stats-horizontal bg-base-100 shadow w-full">
            <div className="stat">
              <div className="stat-title">Projects Shipped</div>
              <div className="stat-value text-primary">40+</div>
              <div className="stat-desc">Production web apps & sites</div>
            </div>
            <div className="stat">
              <div className="stat-title">Client Satisfaction</div>
              <div className="stat-value text-secondary">99%</div>
              <div className="stat-desc">Long-term partnerships</div>
            </div>
          </div>

          <div className="pt-1">
            <a href="#contact" className="btn btn-primary">
              Work With Us
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
