const AboutPage = () => {
  return (
    <section className="min-h-screen grid md:grid-cols-2 items-center bg-green-50 px-10">
      {/* Left Side - Text */}
      <div className="order-2 md:order-1 space-y-6 text-center md:text-left">
        <h2 className="text-4xl font-bold text-green-700">About Us</h2>
        <p className="text-base text-gray-800 leading-7">
          This About page explains who we are and what we do.  
          The layout splits the screen into two parts: text and image.  
          The diamond-shaped picture on the right adds a unique style.
        </p>
      </div>

      {/* Right Side - Diamond Image */}
      <div className="order-1 md:order-2 flex justify-center md:justify-end">
        <img
          src="/img.jpg"
          alt="About"
          width={200}
          height={200}
          className="rotate-45 border-4 border-green-500 shadow-lg"
        />
      </div>
    </section>
  );
};

export default AboutPage;
