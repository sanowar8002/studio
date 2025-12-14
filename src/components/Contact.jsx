const Contact = () => {
  return (
    <section
      id="contact"
      className="text-gray-600 body-font relative scroll-mt-24"
    >
      <div className="container px-5 py-24 mx-auto flex sm:flex-nowrap flex-wrap">

        {/* MAP SECTION */}
        <div className="lg:w-2/3 md:w-1/2 bg-gray-300 rounded-lg overflow-hidden sm:mr-10 p-10 flex items-end justify-start relative">
          <iframe
            title="map"
            className="absolute inset-0 w-full h-full"
            frameBorder="0"
            marginHeight="0"
            marginWidth="0"
            scrolling="no"
            src="https://maps.google.com/maps?width=100%&height=600&hl=en&q=Smart%20Studio%20Purnea%20Bhatta%20Bazar%20Purnia%20Bihar&ie=UTF8&t=&z=16&iwloc=B&output=embed"
            style={{
              filter: "grayscale(1) contrast(1.2) opacity(0.4)",
            }}
          ></iframe>

          <div className="bg-white relative flex flex-wrap py-6 rounded shadow-md">
            <div className="lg:w-1/2 px-6">
              <h2 className="title-font font-semibold text-gray-900 tracking-widest text-xs">
                ADDRESS
              </h2>
              <p className="mt-1">
                <strong>Smart Studio Purnea</strong><br />
                Shop No-02, Rajeshwari Market,<br />
                In front of THE BIG SHOP,<br />
                Bhatta Bazar, Mehboob Khan Tola,<br />
                Purnia, Bihar 854301, India
              </p>
            </div>

            <div className="lg:w-1/2 px-6 mt-4 lg:mt-0">
              <h2 className="title-font font-semibold text-gray-900 tracking-widest text-xs">
                EMAIL
              </h2>
              <a className="text-indigo-500 leading-relaxed">
                smartstudiopurnea@gmail.com
              </a>

              <h2 className="title-font font-semibold text-gray-900 tracking-widest text-xs mt-4">
                PHONE
              </h2>
              <p className="leading-relaxed">+91 9472641988</p>
            </div>
          </div>
        </div>

        {/* FORM SECTION (unchanged) */}
        <div className="lg:w-1/3 md:w-1/2 bg-white flex flex-col md:ml-auto w-full md:py-8 mt-8 md:mt-0">
          <h2 className="text-gray-900 text-lg mb-1 font-medium title-font">
            Feedback
          </h2>

          <p className="leading-relaxed mb-5 text-gray-600">
            Contact us for photography bookings and inquiries.
          </p>

          <div className="relative mb-4">
            <label htmlFor="name" className="leading-7 text-sm text-gray-600">
              Name
            </label>
            <input
              type="text"
              id="name"
              className="w-full bg-white rounded border border-gray-300 py-1 px-3"
            />
          </div>

          <div className="relative mb-4">
            <label htmlFor="email" className="leading-7 text-sm text-gray-600">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full bg-white rounded border border-gray-300 py-1 px-3"
            />
          </div>

          <div className="relative mb-4">
            <label htmlFor="message" className="leading-7 text-sm text-gray-600">
              Message
            </label>
            <textarea
              id="message"
              className="w-full bg-white rounded border border-gray-300 h-32 py-1 px-3 resize-none"
            ></textarea>
          </div>

          <button className="text-white bg-orange-600 py-2 px-6 hover:text-black hover:bg-orange-800-600 hover:border-b-2 rounded text-lg">
            Send
          </button>
        </div>
      </div>
    </section>
  );
};

export default Contact;
