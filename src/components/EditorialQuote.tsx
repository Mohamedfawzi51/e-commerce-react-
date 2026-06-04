const EditorialQuote = () => {
  return (
    <section className="py-48 bg-surface">
      <div className="max-w-3xl mx-auto px-8 text-center">
        <span className="font-headline italic text-2xl text-on-surface-variant mb-12 block">
          "Our philosophy is simple: we believe that objects should not only
          serve a purpose but elevate the soul of the room they inhabit."
        </span>
        <div className="w-12 h-[1px] bg-primary mx-auto mb-12"></div>
        <h5 className="font-label text-[10px] uppercase tracking-[0.3em] font-bold">
          The Creative Director
        </h5>
      </div>
    </section>
  );
};

export default EditorialQuote;
