// app/testimonials/page.tsx
import Head from 'next/head';
import Image from 'next/image';

const testimonials = [
  {
    quote: "This product has truly transformed our workflow. The support is exceptional!",
    author: "Alice Johnson",
    title: "CEO, InnovateTech",
    avatar: "/images/avatar1.jpg", // Replace with avatar path
  },
  {
    quote: "Never thought a tool could be this intuitive and powerful. Highly recommended!",
    author: "Bob Williams",
    title: "Lead Developer, CodeCrafters",
    avatar: "/images/avatar2.jpg", // Replace with avatar path
  },
  {
    quote: "A game-changer for our small business. Easy to use and incredibly effective.",
    author: "Carol Davis",
    title: "Founder, GrowthHub",
    avatar: "/images/avatar3.jpg", // Replace with avatar path
  },
];

export default function TestimonialsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 to-indigo-900 text-white flex flex-col items-center py-16 px-4">
      <Head>
        <title>Customer Testimonials</title>
      </Head>

      <main className="text-center max-w-4xl mx-auto mb-16">
        <h1 className="text-5xl font-extrabold text-white mb-6">
          What Our Customers Say
        </h1>
        <p className="text-xl text-purple-200">
          Hear directly from the people who love our platform and how it has helped them succeed.
        </p>
      </main>

      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-sm rounded-xl p-8 shadow-xl flex flex-col items-center text-center space-y-6 border border-white/20 hover:scale-105 transition-transform duration-300"
          >
            <blockquote className="text-lg italic leading-relaxed text-gray-200">
              "{testimonial.quote}"
            </blockquote>
            <div className="flex flex-col items-center">
              <div className="relative w-16 h-16 rounded-full overflow-hidden mb-3 border-2 border-purple-400">
                <Image
                  src="/aww.png"
                  alt={testimonial.author}
                  layout="fill"
                  objectFit="cover"
                />
              </div>
              <p className="text-xl font-bold text-white">{testimonial.author}</p>
              <p className="text-sm text-purple-300">{testimonial.title}</p>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}