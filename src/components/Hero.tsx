const Hero = () => {
  return (
    <section className="relative h-[921px] flex items-center overflow-hidden bg-surface-container-low">
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          alt="Luxury interior"
          className="w-full h-full object-cover object-center scale-105"
          data-alt="Minimalist high-end fashion showroom with natural light"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCYpEyC3rl9r88zu7S8oWvNMWAcdX-OFDVahYyxU7ulCadRuzDS8dDFoFgpZaR4K4perM0rokvNOrZq8MkflIMFU32YmDviQtmW3CVS6EmoX1LulE926ovhc1S3xNk8zhcFPO8pKGrmLRocoSB7iv7BlOMe2pbU_ZvgNTcgA6His7OjRaOGr1tjGC2_ARSDRBDcn7wZRXJN9AeDLXWpxf0ZRwB0qQndo4BSftVpznPbpqoIqjs3K6-quAbFwAGOyzAU-HLxe9KKKo4"
        />
        <div className="absolute inset-0 hero-gradient"></div>
      </div>
      <div className="container mx-auto px-8 md:px-12 relative z-10">
        <div className="max-w-2xl">
          <span className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface-variant mb-6 block">
            Spring / Summer 2024
          </span>
          <h1 className="font-headline text-6xl md:text-8xl font-bold tracking-tighter text-on-surface leading-[0.9] mb-8">
            The Art of <br />
            <span className="italic font-normal">Living Well.</span>
          </h1>
          <p className="font-body text-lg text-on-surface-variant mb-10 max-w-md leading-relaxed">
            A curated collection of essential pieces designed for the modern
            aesthetic. Timeless, sustainable, and uncompromising.
          </p>
          <div className="flex items-center gap-6">
            <a
              className="px-10 py-4 bg-gradient-to-r from-primary to-primary-container text-on-primary font-label text-[10px] uppercase tracking-[0.2em] rounded-lg transition-transform hover:scale-[1.02] active:scale-95"
              href="#"
            >
              Shop The Collection
            </a>
            <a
              className="font-label text-[10px] uppercase tracking-[0.2em] border-b border-transparent hover:border-on-surface transition-all py-2"
              href="#"
            >
              View Lookbook
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
