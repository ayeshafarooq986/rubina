export default function Contact() {
  return (
    <div className="min-h-screen grid md:grid-cols-2 items-center bg-yellow-50 px-10">
      {/* Left Side - Text */}
      <div className="space-y-6 text-center md:text-left">
        <h1 className="text-4xl font-semibold text-yellow-800">Contact Us</h1>
        <p className="text-gray-900 text-md leading-7">
          Welcome to our Contact Page.  
          Here you can find ways to connect with us.  
          The right side has a diamond-style image to keep the layout creative.
        </p>
      </div>

      {/* Right Side - Diamond Image */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/img.jpg"
          alt="Contact"
          width={200}
          height={200}
          className="rotate-45 border-4 border-yellow-600 shadow-2xl"
        />
      </div>
    </div>
  );
}
