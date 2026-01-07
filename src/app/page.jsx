"use client";

import { useState } from "react";

export default function App() {
  return <OurToursTable />;
}

const OurToursTable = () => {
  return (
    <div className="flex justify-center flex-col w-280 mx-auto mt-20">
      <h2 className="text-[40px] self-center font-medium">Our Tours</h2>
      <div className="bg-[#10b981] w-28 h-1 self-center mt-3"></div>
      <div className="grid-cols-3 grid  gap-4">
        <ToursTable toursData={toursData} />
      </div>
    </div>
  );
};

const ToursTable = ({ toursData }) => {
  const [tours, setTours] = useState(toursData);

  const notInterested = (id) => {
    const filteredTours = tours.filter((tour) => tour.id !== id);
    setTours(filteredTours);
  };

  const onReset = () => {
    setTours(toursData);
  };

  return tours.map((tour) => {
    const { id, imageURl, info, name, price } = tour;
    const [isReadMore, setIsReadMore] = useState(false);

    const toggleText = () => {
      if (isReadMore) {
        setIsReadMore(false);
      } else {
        setIsReadMore(true);
      }
    };

    const splicedInfo = !isReadMore
      ? info.split(" ").splice(0, 30).join(" ")
      : info;
    //"bold bat" => ['bold', 'bat'] => ['bold'] => 'bold

    return (
      <div key={id} className="py-6 w-88 shadow-xl/20  ">
        <div className="flex flex-col gap-2 ">
          <div className="relative">
            <img
              className="w-88 h-80 object-cover"
              src={imageURl}
              alt={"Photo of" + name}
            />
            <p className="text-white text-[16px] font-medium absolute top-0 right-0 bg-[#10b981] px-4 py-2">
              {"$" + price}
            </p>
          </div>
          <div className="px-4 flex gap-2 flex-col">
            <h3 className="text-xl font-medium  ">{name}</h3>

            <div>
              <p className="text text-gray-500 text-[16px]">
                {splicedInfo}
                <button
                  onClick={toggleText}
                  className="text-emerald-500 font-bold flex justify-self-start"
                >
                  {isReadMore ? "Show less" : "..Read more"}
                </button>
              </p>
            </div>

            <button
              onClick={() => notInterested(id)}
              className="text-[#10b981] text-[13px] border-2 py-1.5 w-full border-green-500 rounded-sm hover:bg-[#10b981] hover:text-white "
            >
              Not Interested
            </button>

            <button
              onClick={() => onReset()}
              className="text-[#148962] text-[13px] border-2 py-1.5 w-full border-green-500 rounded-sm hover:bg-[#10b981] hover:text-white "
            >
              Reset
            </button>
          </div>
        </div>
      </div>
    );
  });
};

const toursData = [
  {
    id: 1,
    imageURl: "https://www.course-api.com/images/tours/tour-1.jpeg",
    info: "Paris is synonymous with the finest things that culture can offer art, fashion, food, literature, and ideas. On this tour, your Paris-savvy Rick Steves guide will immerse you in the very best of the City of Light: the masterpiece-packed Louvre and Orsay museums, resilient Notre-Dame Cathedral, exquisite Sainte-Chapelle, and extravagant Palace of Versailles. You'll also enjoy guided neighborhood walks through the city's historic heart as well as quieter moments to slow down and savor the city's intimate cafés, colorful markets, and joie de vivre. Join us for the Best of Paris in 7 Days!",
    name: "Best of Paris in 7 Days Tour",
    price: "1,995",
  },
  {
    id: 2,
    imageURl: "https://www.course-api.com/images/tours/tour-2.jpeg",
    info: "Rick Steves Best of Ireland tour kicks off with the best of Dublin, followed by Ireland's must-see historical sites, charming towns, music-filled pubs, and seaside getaways — including Kinsale, the Dingle Peninsula, the Cliffs of Moher, the Aran Islands, Galway, Connemara, Giant's Causeway, and the compelling city of Belfast. All along the way, Rick's guides will share their stories to draw you in to the Emerald Isle, and the friendliness of the people will surely steal your heart. Join us for the Best of Ireland in 14 Days!",
    name: "Best of Ireland in 14 Days Tour",
    price: "3,895",
  },
  {
    id: 3,
    imageURl: "https://www.course-api.com/images/tours/tour-3.jpeg",
    info: "Let's go where classical music, towering castles, and the-hills-are-alive scenery welcome you to the gemütlichkeit of Bavaria and opulence of Austria's Golden Age. Your Rick Steves guide will bring this region's rich history and culture to life in festive Munich, Baroque Salzburg, sparkling Lake Hallstatt, monastic Melk, the blue Danube, and royal Vienna — with cozy villages and alpine vistas all along the way. Join us for the Best of Munich, Salzburg & Vienna in 8 Days! ",
    name: "Best of Salzburg & Vienna in 8 Days Tour",
    price: "2,695",
  },
  {
    id: 4,
    imageURl: "https://www.course-api.com/images/tours/tour-4.jpeg",
    info: "Our Rome tour serves up Europe's most intoxicating brew of dazzling art, earth-shaking history, and city life with style. On this Rome vacation, your tour guide will resurrect the grandeur of ancient Rome's Colosseum, Forum, Pantheon, and nearby Ostia Antica. From the Renaissance and Baroque eras, you'll marvel at St. Peter's Basilica, the Vatican Museums, Sistine Chapel, and Borghese Gallery. You'll also enjoy today's Rome, with neighborhood walking tours, memorable restaurants, and time to explore on your own. Join us for the Best of Rome in 7 Days! ",
    name: "Best of Rome in 7 Days Tour",
    price: "3,895",
  },

  {
    id: 5,
    imageURl: "https://www.course-api.com/images/tours/tour-5.jpeg",
    info: "Starting in the colorful port city of Gdańsk, you'll escape the crowds and embrace the understated elegance of ready-for-prime-time Poland for 10 days. With an expert Rick Steves guide at your side, you'll experience mighty Malbork castle, the cobbly-cute village of Toruń, Poland's contemporary capital of Warsaw, the spiritual Jasna Góra Monastery, and charming Kraków — Poland's finest city. In this land of surprises — so trendy and hip, yet steeped in history — there's so much to discover. Join us for the Best of Poland in 10 Days!",
    name: "Best of Poland in 10 Days Tour",
    price: "2,595",
  },
];
