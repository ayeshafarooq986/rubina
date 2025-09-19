export default function Home() {
  return (
    <main className="min-h-screen grid md:grid-cols-2 items-center bg-blue-50 px-10">
      {/* Left Side - Text */}
      <div className="space-y-6 text-center md:text-left">
        <h1 className="text-5xl font-extrabold text-blue-800">Welcome Home</h1>
        <p className="text-lg text-gray-700 leading-relaxed">
          This is the Home Page of our Next.js project.  
          On the left side you see text, and on the right side a unique diamond-shaped image.  
          Tailwind makes this layout clean and responsive.
        </p>
      </div>

      {/* Right Side - Diamond Image */}
      <div className="flex justify-center md:justify-end">
        <img
          src="/img.jpg"
          alt="Home"
          width={200}
          height={200}
          className="rotate-45 shadow-xl border-4 border-blue-400"
        />
      </div>
    </main>
  );
}
