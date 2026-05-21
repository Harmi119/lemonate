import { useRef } from 'react';
import { useMediaQuery } from 'react-responsive';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText, ScrollTrigger } from 'gsap/all';

// Import constants
import { cocktailLists, mockTailLists } from '../constants';

const Cocktails = () => {
  const cocktailRef = useRef(null);
  const mocktailRef = useRef(null);
  const isMobile = useMediaQuery({ maxWidth: 767 });

  useGSAP(() => {
    gsap.registerPlugin(SplitText, ScrollTrigger);

    // Cocktail Title
    const cocktailTitle = new SplitText('.cocktail-title', { type: 'words' });
    gsap.from(cocktailTitle.words, {
      opacity: 0,
      y: 20,
      stagger: 0.05,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: cocktailRef.current,
        start: 'top 80%',
      },
    });

    // Mocktail Title
    const mocktailTitle = new SplitText('.mocktail-title', { type: 'words' });
    gsap.from(mocktailTitle.words, {
      opacity: 0,
      y: 20,
      stagger: 0.05,
      duration: 0.8,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: mocktailRef.current,
        start: 'top 80%',
      },
    });

    // List Items
    gsap.from('.cocktail-item', {
      opacity: 0,
      x: -50,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.5,
      scrollTrigger: {
        trigger: cocktailRef.current,
        start: 'top 80%',
      },
    });

    gsap.from('.mocktail-item', {
      opacity: 0,
      x: 50,
      stagger: 0.1,
      duration: 0.8,
      ease: 'power2.out',
      delay: 0.5,
      scrollTrigger: {
        trigger: mocktailRef.current,
        start: 'top 80%',
      },
    });
  }, [isMobile]);

  return (
    <section
      id="cocktails"
      className="noisy relative min-h-screen w-full flex flex-col justify-center items-center text-white overflow-hidden"
    >
      {/* Background Video */}
      <video
        src="/src/Source/videos/output.mp4" // ✅ served from /public/videos/
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 w-full h-full object-cover -z-10"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 -z-10"></div>

      {/* Decorative Leaves */}
      <img
        src="/src/Source/images/cocktail-left-leaf.jpg"
        alt="l-leaf"
        className="absolute left-0 top-10"
      />
      <img
        src="/src/Source/images/cocktail-right-leaf.jpg"
        alt="r-leaf"
        className="absolute right-0 top-10"
      />

      {/* Lists */}
      <div className="list flex flex-col md:flex-row justify-between items-start w-full max-w-6xl px-8 py-16">
        {/* Cocktails */}
        <div ref={cocktailRef} className="popular w-full md:w-5/12">
          <h2 className="cocktail-title text-2xl font-bold mb-6">
            Most popular cocktails:
          </h2>
          <ul className="space-y-4">
            {cocktailLists.map((drink) => (
              <li
                key={drink.name}
                className="cocktail-item flex justify-between items-center"
              >
                <div className="md:me-28">
                  <h3 className="text-lg font-semibold">{drink.name}</h3>
                  <p className="text-sm text-gray-200">
                    {drink.country} | {drink.detail}
                  </p>
                </div>
                <span className="font-medium">- {drink.price}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Mocktails */}
        <div ref={mocktailRef} className="loved w-full md:w-5/12">
          <h2 className="mocktail-title text-2xl font-bold mb-6">
            Most loved mocktails:
          </h2>
          <ul className="space-y-4">
            {mockTailLists.map((drink) => (
              <li
                key={drink.name}
                className="mocktail-item flex justify-between items-center"
              >
                <span className="font-medium">- {drink.price}</span>
                <div className="md:me-28 text-right">
                  <h3 className="text-lg font-semibold">{drink.name}</h3>
                  <p className="text-sm text-gray-200">
                    {drink.country} | {drink.detail}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default Cocktails;
