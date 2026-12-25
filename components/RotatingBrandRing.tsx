
"use client";

import styles from "./RotatingBrandRing.module.css";

const brands = [
  { name: "REACT", sub: "Frontend" },
  { name: "NEXT.JS", sub: "Web Solutions" },
  { name: "NODE.JS", sub: "Backend" },
  { name: "PYTHON", sub: "AI & Machine Learning" },
  { name: "MONGODB", sub: "Database" },
  { name: "AWS", sub: "Cloud Solutions" },
  { name: "AZURE", sub: "Cloud Computing" },
  { name: "DOCKER", sub: "DevOps" },
  { name: "LARAVEL", sub: "Web Development" },
  { name: "TYPESCRIPT", sub: "Modern Development" },
  { name: "KUBERNETES", sub: "Infrastructure" },
  { name: "GRAPHQL", sub: "API Development" },
];


export default function RotatingBrandRing() {
  return (
    <section className={styles.section}>
      {/* Background grid */}
      <div className={styles.grid} />

      {/* Decorative circles */}
      {/* <div className={styles.circleLeft} /> */}
      {/* <div className={styles.circleRight} /> */}

      <div className={styles.container}>
       

        {/* 3D Ring */}
        <div className={styles.scene}>
          <div className={styles.ring}>
            {/* Elliptical ring outline */}
            {/* <div className={styles.ringOutline} /> */}

            {/* Rotating brand track */}
            <div className={styles.orbit}>
              {brands.map((brand, index) => (
                <div
                  key={brand.name}
                  className={styles.brandPosition}
                  style={
                    {
                      "--angle": `${index * (360 / brands.length)}deg`,
                    } as React.CSSProperties
                  }
                >
                  <div className={styles.brandContent}>
                    <span className={styles.brandName}>
                      {brand.name}
                    </span>

                    <span className={styles.brandSub}>
                      {brand.sub}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <p className={styles.footer}>
          <span>VISION CLICKS</span>
          <span className={styles.footerTagline}>
            BUILT ON TRUST · POWERED BY INNOVATION
          </span>
        </p>
      </div>
    </section>
  );
}
