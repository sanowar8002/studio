const Gallery = () => {
    const images = [
      "img/package1.jpg",
      "img/package2.jpg",
      "img/package3.jpg",
      "img/package4.jpg",
      "img/package5.jpg",
      "img/package6.jpg",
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
  