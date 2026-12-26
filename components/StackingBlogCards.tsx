
"use client";

const blogs = [
  {
    number: "01 / 04",
    category: "RESTAURANT",
    title: "SHIMLA SPICE",
    description:
      "A cinematic, award-winning restaurant site for three branches.",
    review:
      "From start to finish, the service was professional, friendly and excellent.",
    author: "GOOGLE REVIEW · SHIMLA SPICE",
    color: "#F4F9F9",
    accent: "#008C95",
    image:
      "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=1200",
  },
  {
    number: "02 / 04",
    category: "COMMUNITY",
    title: "EDEN COMMUNITY ASSOCIATION",
    description:
      "Seven community projects, one clear and welcoming home.",
    review:
      "Dave did an excellent job designing the website for Eden Community Association.",
    author: "GOOGLE REVIEW · EDEN COMMUNITY",
    color: "#E5F7F5",
    accent: "#006B73",
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200",
  },
  {
    number: "03 / 04",
    category: "RETAIL",
    title: "BARGAIN EXCHANGE",
    description:
      "A shop site with its own stock system and staff logins.",
    review:
      "Working with the team was seamless from start to finish.",
    author: "GOOGLE REVIEW · BARGAIN EXCHANGE",
    color: "#D9F3F2",
    accent: "#008C95",
    image:
      "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=1200",
  },
  {
    number: "04 / 04",
    category: "EDUCATION",
    title: "GATEWAYS EDUCATION & WELLBEING",
    description:
      "A calm, trustworthy site for families, schools and councils.",
    review:
      "Efficient, friendly, effective. Really pleased with my new website.",
    author: "GOOGLE REVIEW · GATEWAYS EDUCATION",
    color: "#EFFAFB",
    accent: "#006B73",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?w=1200",
  },
];

export default function StackingBlogCards() {
  return (
    <section className="bg-[#10243A] px-3 py-20 md:px-8">

      {/* Section Heading */}
      <div className="mx-auto mb-16 max-w-7xl text-center text-white">
        <span className="text-sm uppercase tracking-[5px] text-[#008C95]">
          Our Latest Projects
        </span>

        <h2 className="mt-5 text-4xl font-black md:text-6xl">
          Selected <span className="text-[#008C95]">Works.</span>
        </h2>

        <p className="mx-auto mt-5 max-w-xl text-gray-400">
          Creative ideas transformed into meaningful digital experiences.
        </p>
      </div>

      {/* Sticky Cards */}
      <div className="relative mx-auto max-w-[1500px] pb-[20vh]">

        {blogs.map((blog, index) => (
          <article
            key={blog.number}
            className="sticky mb-[18vh] flex min-h-[650px] flex-col overflow-hidden rounded-[28px] border-t-[7px] p-7 shadow-2xl md:h-[82vh] md:min-h-[600px] md:flex-row md:items-center md:gap-10 md:p-12"
            style={{
              top: "24px",
              zIndex: index + 1,
              backgroundColor: blog.color,
              borderTopColor: blog.accent,
            }}
          >

            {/* Left Content */}
            <div className="relative z-10 flex w-full flex-col justify-center md:w-[42%]">

              <div className="mb-9 flex items-center gap-3 text-xs font-medium tracking-widest text-gray-700">
                <span>{blog.number}</span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#008C95]" />
                <span>{blog.category}</span>
              </div>

              <h3
                className="max-w-xl text-4xl font-black leading-[0.95] tracking-tight md:text-5xl lg:text-6xl"
                style={{ color: blog.accent }}
              >
                {blog.title}
              </h3>

              <p className="mt-7 max-w-lg text-lg leading-relaxed text-gray-900 md:text-xl">
                {blog.description}
              </p>

              <div className="my-8 h-px w-full bg-black/20" />

              <div className="text-xl tracking-widest text-yellow-500">
                ★★★★★
              </div>

              <p className="mt-4 text-base font-medium leading-relaxed text-gray-900">
                &quot;{blog.review}&quot;
              </p>

              <span className="mt-4 text-[11px] tracking-widest text-gray-600">
                {blog.author}
              </span>

              <a
                href="#contact"
                className="mt-8 flex w-fit items-center gap-5 rounded-full bg-[#008C95] px-7 py-4 font-semibold text-black transition-all duration-300 hover:gap-8 hover:bg-[#006B73]"
              >
                Read the case study
                <span>→</span>
              </a>
            </div>

            {/* Right Website Preview */}
            <div className="mt-10 w-full md:mt-0 md:w-[58%]">

              <div className="overflow-hidden rounded-2xl border-[7px] border-[#171717] bg-black shadow-2xl">

                {/* Browser Header */}
                <div className="flex h-8 items-center gap-2 bg-[#171717] px-4">
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-500" />
                  <span className="h-2.5 w-2.5 rounded-full bg-gray-500" />
                </div>

                {/* Website Image */}
                <img
                  src={blog.image}
                  alt={blog.title}
                  className="h-[280px] w-full object-cover md:h-[420px]"
                />
              </div>

              {/* Mobile Preview Decoration */}
              <div className="ml-auto mt-[-100px] hidden w-[105px] overflow-hidden rounded-[22px] border-[5px] border-black shadow-2xl md:block lg:w-[125px]">
                <img
                  src={blog.image}
                  alt={`${blog.title} mobile preview`}
                  className="h-[200px] w-full object-cover"
                />
              </div>

            </div>
          </article>
        ))}

      </div>
    </section>
  );
}
