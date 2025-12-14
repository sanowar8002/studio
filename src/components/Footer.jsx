const Footer = () => {
    return (
      <footer className="bg-gray-900 text-gray-300 py-6">
        <div className="container mx-auto px-5 flex flex-col sm:flex-row items-center justify-between">
          {/* Branding / Info */}
          <div className="text-center sm:text-left">
            <p className="text-lg font-semibold">Smart Studio</p>
            <p className="text-sm mt-1">Phone: +91 9472641988</p>
            <p className="text-sm">smartstudiopurnea@gmail.com</p>
          </div>
  
          {/* Social Icons */}
          <div className="flex mt-4 sm:mt-0 space-x-8">
            {/* Instagram */}
            <a href="#" className="text-gray-300 hover:text-pink-500">
              <svg
                fill="currentColor"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="0"
                className="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="none"
                  d="M12 2.163c3.204 0 3.584.012 4.849.07 1.366.062 2.633.344 3.608 1.32.975.975 1.258 2.242 1.32 3.608.058 1.265.07 1.645.07 4.849s-.012 3.584-.07 4.849c-.062 1.366-.345 2.633-1.32 3.608-.975.975-2.242 1.258-3.608 1.32-1.265.058-1.645.07-4.849.07s-3.584-.012-4.849-.07c-1.366-.062-2.633-.345-3.608-1.32-.975-.975-1.258-2.242-1.32-3.608C2.175 15.584 2.163 15.204 2.163 12s.012-3.584.07-4.849c.062-1.366.345-2.633 1.32-3.608.975-.975 2.242-1.258 3.608-1.32C8.416 2.175 8.796 2.163 12 2.163zm0-2.163C8.741 0 8.332.013 7.052.072 5.775.13 4.605.392 3.635 1.362c-.97.97-1.232 2.14-1.29 3.417C2.013 5.668 2 6.077 2 9.337v5.326c0 3.26.013 3.669.072 4.949.058 1.277.32 2.447 1.29 3.417.97.97 2.14 1.232 3.417 1.29 1.28.059 1.689.072 4.949.072s3.669-.013 4.949-.072c1.277-.058 2.447-.32 3.417-1.29.97-.97 1.232-2.14 1.29-3.417.059-1.28.072-1.689.072-4.949V9.337c0-3.26-.013-3.669-.072-4.949-.058-1.277-.32-2.447-1.29-3.417-.97-.97-2.14-1.232-3.417-1.29C15.668.013 15.259 0 12 0z"
                ></path>
                <circle cx="12" cy="12" r="3.6"></circle>
                <circle cx="18.406" cy="5.594" r="1.44"></circle>
              </svg>
            </a>
  
            {/* Facebook */}
            <a href="#" className="text-gray-300 hover:text-blue-600">
              <svg
                fill="currentColor"
                className="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path d="M22.675 0H1.325C.593 0 0 .593 0 1.326v21.348C0 23.407.593 24 1.325 24h11.495v-9.294H9.691V11.01h3.129V8.413c0-3.1 1.894-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.763v2.31h3.587l-.467 3.696h-3.12V24h6.116c.73 0 1.324-.593 1.324-1.326V1.326C24 .593 23.407 0 22.675 0z"/>
              </svg>
            </a>
  
            {/* Telegram */}
            <a href="#" className="text-gray-300 hover:text-blue-400">
              <svg
                fill="currentColor"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="0"
                className="w-6 h-6"
                viewBox="0 0 24 24"
              >
                <path
                  stroke="none"
                  d="M12 0C5.372 0 0 5.373 0 12c0 6.627 5.372 12 12 12 6.628 0 12-5.373 12-12 0-6.627-5.372-12-12-12zm5.57 8.163l-1.86 8.753c-.141.608-.51.758-1.033.473l-2.85-2.103-1.375 1.326c-.152.152-.28.28-.574.28l.205-2.911 5.307-4.797c.23-.205-.05-.32-.356-.115l-6.56 4.13-2.827-.884c-.614-.191-.626-.614.128-.91l11.053-4.26c.512-.191.961.128.79.884z"
                ></path>
              </svg>
            </a>
          </div>
        </div>
  
        {/* Copyright */}
        <p className="text-center text-sm mt-4">© 2025 Smart Studio. All rights reserved.</p>
      </footer>
    );
  };
  
  export default Footer;
  