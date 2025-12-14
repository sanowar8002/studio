const Gallery = () => {
  const images = [
    `${import.meta.env.BASE_URL}img/package1.jpg`,
    `${import.meta.env.BASE_URL}img/package2.jpg`,
    `${import.meta.env.BASE_URL}img/package3.jpg`,
    `${import.meta.env.BASE_URL}img/package4.jpg`,
    `${import.meta.env.BASE_URL}img/package5.jpg`,
    `${import.meta.env.BASE_URL}img/package6.jpg`,
  ];

  return (
    <section id="gallery" className="py-20 text-center">
      <h2 className="text-3xl font-semibold mb-6">Gallery</h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 px-10">
        {images.map((img, index) => (
          <div key={index} className="h-56 w-full rounded overflow-hidden">
            <img
              src={img}
              alt={`gallery-${index}`}
              className="h-full w-full object-cover"
            />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;
