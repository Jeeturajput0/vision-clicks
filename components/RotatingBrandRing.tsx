
"use client";

const brands = [
  { name: "REACT", sub: "Frontend", angle: "[--angle:0deg]" },
  { name: "NEXT.JS", sub: "Web Solutions", angle: "[--angle:30deg]" },
  { name: "NODE.JS", sub: "Backend", angle: "[--angle:60deg]" },
  { name: "PYTHON", sub: "AI & Machine Learning", angle: "[--angle:90deg]" },
  { name: "MONGODB", sub: "Database", angle: "[--angle:120deg]" },
  { name: "AWS", sub: "Cloud Solutions", angle: "[--angle:150deg]" },
  { name: "AZURE", sub: "Cloud Computing", angle: "[--angle:180deg]" },
  { name: "DOCKER", sub: "DevOps", angle: "[--angle:210deg]" },
  { name: "LARAVEL", sub: "Web Development", angle: "[--angle:240deg]" },
  { name: "TYPESCRIPT", sub: "Modern Development", angle: "[--angle:270deg]" },
  { name: "KUBERNETES", sub: "Infrastructure", angle: "[--angle:300deg]" },
  { name: "GRAPHQL", sub: "API Development", angle: "[--angle:330deg]" },
];


export default function RotatingBrandRing() {
  return (
    <section className="group relative flex min-h-[220px] w-full items-center justify-center overflow-hidden bg-[#F4F9F9] py-[10px] text-[#101828] max-[640px]:min-h-[550px]">
      {/* Background grid */}
      <div className="absolute inset-0 [background-image:linear-gradient(to_right,rgba(16,24,40,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,24,40,0.05)_1px,transparent_1px)] [background-size:155px_155px]" />

      <div className="relative z-[2] w-full">
       
        {/* 3D Ring */}
        <div className="relative flex h-[430px] w-full items-center justify-center [perspective:1200px] [perspective-origin:50%_50%] max-[640px]:h-[360px] max-[640px]:[perspective:850px]">
          <div className="relative h-[380px] w-[min(1050px,94vw)] [transform:rotateX(-8deg)_rotateZ(-12deg)] [transform-style:preserve-3d] max-[1024px]:w-[90vw] max-[640px]:h-[250px] max-[640px]:w-[94vw] max-[640px]:[transform:rotateX(-12deg)_rotateZ(-10deg)]">
            {/* Rotating brand track */}
            <div className="absolute inset-0 [animation:rotating-brand-ring_32s_linear_infinite] [transform-style:preserve-3d] group-hover:[animation-play-state:paused] motion-reduce:[animation:none]">
              {brands.map((brand) => (
                <div
                  key={brand.name}
                  className={`absolute top-1/2 left-1/2 mt-[-35px] ml-[-105px] w-[210px] [transform:rotateY(var(--angle))_translateZ(460px)] [transform-style:preserve-3d] max-[1024px]:[transform:rotateY(var(--angle))_translateZ(380px)] max-[640px]:mt-[-25px] max-[640px]:ml-[-65px] max-[640px]:w-[130px] max-[640px]:[transform:rotateY(var(--angle))_translateZ(220px)] ${brand.angle}`}
                >
                  <div className="flex flex-col items-center text-center whitespace-nowrap [backface-visibility:visible]">
                    <span className="text-[clamp(20px,2.4vw,35px)] font-black leading-none tracking-[-1.5px] text-[#101828] [animation:rotating-brand-name_5s_ease-in-out_infinite_alternate] group-hover:[animation-play-state:paused] motion-reduce:[animation:none] max-[640px]:text-[18px]">
                      {brand.name}
                    </span>

                    <span className="mt-[7px] font-[Georgia,serif] text-[clamp(20px,2vw,31px)] italic text-[#0E6F67] [animation:rotating-brand-sub_5s_ease-in-out_infinite_alternate] group-hover:[animation-play-state:paused] motion-reduce:[animation:none] max-[640px]:text-[18px]">
                      {brand.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className="mt-5 text-center text-[12px] font-extrabold tracking-[0.22em] text-[#256CC5] max-[640px]:text-[10px] max-[640px]:tracking-[0.18em]">
          <span>VISION CLICKS</span>
          <span className="mt-[5px] block text-[9px] font-medium tracking-[0.16em] text-[#64748B] max-[640px]:text-[7px] max-[640px]:tracking-[0.1em]">
            BUILT ON TRUST · POWERED BY INNOVATION
          </span>
        </p>
      </div>
    </section>
  );
}
