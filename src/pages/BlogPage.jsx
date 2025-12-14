const BlogPage = () => {
    return (
      <section className="pt-24 px-10">
        <h1 className="text-4xl font-semibold mb-6">Blog</h1>
  
        <div className="grid md:grid-cols-3 gap-6">
          {[1,2,3,4,5,6].map((i) => (
            <div key={i} className="shadow rounded overflow-hidden">
              <img src="dummy.jpg" alt="blog" className="h-48 w-full object-cover" />
              <div className="p-4">
                <h3 className="font-semibold">Blog Title {i}</h3>
                <p className="text-sm mt-2">Blog content preview...</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    );
  };
  
  export default BlogPage;
  