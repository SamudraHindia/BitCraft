import { useState } from "react";
import { team } from "../../data/team";

export default function AboutTeam() {
  const [index, setIndex] = useState(0);

  const prev = () =>
    setIndex((index - 1 + team.length) % team.length);

  const next = () =>
    setIndex((index + 1) % team.length);

  return (
    <section className="min-h-screen flex flex-col items-center justify-center mt-50">
      <div><h1 className="text-6xl my-20 font-bold">- OUR TEAMS -</h1></div>
      <div className="max-w-7xl border grid grid-cols-2 gap-20 p-2">

        {/* TEXT */}
        <div className="p-5">
          <h2 className="text-8xl font-semibold">
            {team[index].name}
          </h2>
          <p className="mt-2 text-2xl tracking-widest">
            {team[index].role}
          </p>

          <p className="mt-8 text-neutral-600 leading-relaxed text-2xl">
            {team[index].desc}
          </p>

          <div className="border w-45 flex justify-center rounded-2xl h-10 items-center mt-20">
          <a href="">
            {team[index].link}
          </a>
          </div>

        </div>

        {/* IMAGE */}
        <div className="relative">
          <img
            src={team[index].image}
            alt={team[index].name}
            className="w-full h-[520px] object-cover"
          />

          <button
            onClick={prev}
            className="absolute left-[-40px] top-1/2 -translate-y-1/2 text-3xl"
          >
            ‹
          </button>

          <button
            onClick={next}
            className="absolute right-[-40px] top-1/2 -translate-y-1/2 text-3xl"
          >
            ›
          </button>
        </div>

      </div>
    </section>
  );
}
