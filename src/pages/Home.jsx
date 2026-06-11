const features = [
  {
    title: "Fast Development",
    desc: "Build projects quickly and efficiently.",
  },
  {
    title: "Responsive Design",
    desc: "Looks great on every device.",
  },
  {
    title: "Secure Systems",
    desc: "Strong security solutions.",
  },
  {
    title: "Cloud Integration",
    desc: "Cloud ready applications.",
  },
];

function Home() {
  return (
    <div>
      <section className="bg-blue-600 text-white text-center py-24">
        <h1 className="text-5xl font-bold">
          Innovative Solutions for Modern Businesses
        </h1>

        <p className="mt-4">
          We provide professional software solutions.
        </p>

        <div className="mt-6">
          <button className="bg-white text-blue-600 px-5 py-2 rounded mr-3">
            Get Started
          </button>

          <button className="border px-5 py-2 rounded">
            Learn More
          </button>
        </div>
      </section>

      <section className="p-10">
        <h2 className="text-3xl font-bold text-center mb-8">
          Our Features
        </h2>

        <div className="grid md:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="shadow-lg p-5 rounded-lg text-center"
            >
              <h3 className="font-bold">{feature.title}</h3>
              <p>{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Home;