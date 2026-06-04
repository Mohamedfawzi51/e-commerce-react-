const NewArrivals = () => {
  return (
    <section className="py-32 px-8 md:px-12 max-w-[1920px] mx-auto bg-surface">
      <div className="flex flex-col md:flex-row justify-between items-end mb-20">
        <div className="max-w-xl">
          <h2 className="font-headline text-4xl font-bold tracking-tight mb-4">
            New Arrivals
          </h2>
          <p className="text-on-surface-variant leading-relaxed">
            Discover the latest additions to our permanent collection. Each
            piece is hand-selected for its architectural integrity and
            craftsmanship.
          </p>
        </div>
        <a
          className="font-label text-[10px] uppercase tracking-[0.2em] text-on-surface-variant hover:text-primary transition-colors mt-8 md:mt-0"
          href="#"
        >
          Browse All (24)
        </a>
      </div>
      <div className="grid grid-cols-12 gap-8 md:gap-12">
        {/* <!-- Large Featured Item --> */}
        <div className="col-span-12 md:col-span-7 group cursor-pointer">
          <div className="relative overflow-hidden aspect-[4/5] bg-surface-container rounded-xl mb-6">
            <img
              alt="Structured Coat"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              data-alt="Model wearing a long black structured wool coat"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBY9VzXb-evdYVIMi_t2JZmzbZCljGoti_Hp4UttZfbM16LZOqdMAVV2TQVXF2swqYbV4wm68wgxsOs9zJPPSUOQ16Udalokb4C5778yDteYLA8dHNHaWy8CXl0U7nHpP0NSujhgl0CZ3lhNpuw0FWpp4tbgbmvSGwhWe3-okrMGIzTdnyOGBz4mOpIQlqJK7Ax-VhlSqT8jIv_LdIyJNmHR0XxtWnuOYfPsRCji9am80eWKmq-bBTcd_AOMzS1mAqYMiT_dWA8d-0"
            />
            <button className="absolute bottom-8 right-8 w-14 h-14 rounded-full bg-white/90 backdrop-blur-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="material-symbols-outlined text-primary">
                add
              </span>
            </button>
          </div>
          <div className="flex justify-between items-start">
            <div>
              <span className="font-label text-[9px] uppercase tracking-widest text-on-surface-variant">
                Outerwear
              </span>
              <h3 className="font-headline text-xl font-bold mt-1">
                Structured Wool Overcoat
              </h3>
            </div>
            <span className="font-body text-lg">$890</span>
          </div>
        </div>
        {/* <!-- Secondary Items --> */}
        <div className="col-span-12 md:col-span-5 flex flex-col gap-16 pt-0 md:pt-32">
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden aspect-square bg-surface-container rounded-xl mb-6">
              <img
                alt="Silk Shirt"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt="Detail shot of a cream-colored silk shirt fabric"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDYg0zfdvoh-AjNkzr96u_1lqJ6F3AaG1b5O06dF5ExXgrj4bc3SveiJPQOPyfpAnhbqRx6hARkx6JF_nBmNUA3817GRRZHYdnK_foeAmbKEYMd4Fue3hEKsRvSwbYf3V3oP7LLO0LGKZI58lgQDSPdzLjlej9Wvc51h8cROVX6tKnEIpKyr8yCUXWhydbpVcFL60yubehw1Ye9vGoDmWWgddiycWtZu8AX23GPkEA0W3C-Dm57oF_flSrL-pAA7SsNJ1-KJ54CTz0"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-label text-[9px] uppercase tracking-widest text-on-surface-variant">
                  Essentials
                </span>
                <h3 className="font-headline text-xl font-bold mt-1">
                  Raw Silk Blouse
                </h3>
              </div>
              <span className="font-body text-lg">$340</span>
            </div>
          </div>
          <div className="group cursor-pointer">
            <div className="relative overflow-hidden aspect-square bg-surface-container rounded-xl mb-6">
              <img
                alt="Leather Bag"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                data-alt="Minimalist black leather handbag on a concrete pedestal"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDsNNR9Cj1CuRDkJp0PBPpRPm1dduYlz5aAu201q483GWsqILWgCFoFE41WC5ULvxZz_fMN7aIKLEHmt9nmI9TrtZPF2aHtZb07WqLwJijXbn9fBUAPujrDLkt8fM8pWChb5q8wZ2S9gDRX5sulzUTXOSspUh9gx0RBX6xt0E5yTJutrlRP3NUj8V8TnW9Ga3AsV-rv3b8L7zhFvMNHWY1GVdKssl0BaDYrTdyAd9nki-Pcbykcu1a-CTEOhBrkuvpYhCxRIjUju1Y"
              />
            </div>
            <div className="flex justify-between items-start">
              <div>
                <span className="font-label text-[9px] uppercase tracking-widest text-on-surface-variant">
                  Accessories
                </span>
                <h3 className="font-headline text-xl font-bold mt-1">
                  Bespoke Calfskin Tote
                </h3>
              </div>
              <span className="font-body text-lg">$1,200</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewArrivals;
