const GalleryPage = () => {
    return (
      <section className="pt-24 px-10">
        <h1 className="text-4xl font-semibold mb-6">Gallery</h1>
  
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map((i) => (
            <img
              key={i}
              src="dummy.jpg"
              alt="gallery"
              className="h-48 w-full object-cover rounded"
            />
          ))}
        </div>
      </section>
    );
  };
  
  export default GalleryPage;
  