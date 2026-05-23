const Hero = () => {
  return (
    <section className="hero-gradient min-h-[90vh] flex flex-col items-center justify-center text-center px-6 pt-20">
      <div className="max-w-4xl">
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight">
          Grow Smartly with<br></br>{" "}
          <span className="underline decoration-white/30">Herbal Care</span>
        </h1>
        <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto font-light">
          Empowering with Natural Ingredients over Chemicals Your journey to
          Natures Essences starts here.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-white text-[#00b09b] px-10 py-4 rounded-full font-bold text-lg hover:bg-slate-100 transition shadow-xl">
            Get Started
          </button>
          <button className="bg-white/20 backdrop-blur-sm text-white border border-white/30 px-10 py-4 rounded-full font-bold text-lg hover:bg-white/30 transition">
            View Our Customers
          </button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
