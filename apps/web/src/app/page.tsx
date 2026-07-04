"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

interface CatImage {
  id: string;
  url: string;
  width: number;
  height: number;
}

const SLEEPY_BREEDS = [
  "bslo",
  "排",
  "ragd",
  "sibe",
  "pers",
  "mcoo",
];

async function fetchSleepingCats(): Promise<CatImage[]> {
  const res = await fetch(
    "https://api.thecatapi.com/v1/images/search?limit=12&size=medium",
    { headers: { "x-api-key": "live_demo" } }
  );
  const data = await res.json();
  return data;
}

export default function Home() {
  const [cats, setCats] = useState<CatImage[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSleepingCats().then((c) => {
      setCats(c);
      setLoading(false);
    });
  }, []);

  return (
    <main className="min-h-screen px-6 py-12 max-w-6xl mx-auto">
      <header className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-3">😴 Sleeping Cats</h1>
        <p className="text-gray-400 text-lg">
          A calming gallery of cats who take naps very seriously
        </p>
        <button
          onClick={() => {
            setLoading(true);
            fetchSleepingCats().then((c) => {
              setCats(c);
              setLoading(false);
            });
          }}
          className="mt-6 px-6 py-3 bg-white text-black font-semibold rounded-full hover:bg-gray-200 transition"
        >
          More Cats 🐱
        </button>
      </header>

      {loading ? (
        <div className="flex justify-center items-center h-64">
          <span className="text-2xl">Loading...</span>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {cats.map((cat, i) => (
            <div
              key={cat.id}
              className="relative rounded-2xl overflow-hidden bg-gray-800 aspect-[4/3] group"
            >
              <Image
                src={cat.url}
                alt={`Sleeping cat ${i + 1}`}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
            </div>
          ))}
        </div>
      )}

      <footer className="text-center mt-16 text-gray-500 text-sm">
        Photos from{" "}
        <a href="https://thecatapi.com" className="underline hover:text-white">
          The Cat API
        </a>
      </footer>
    </main>
  );
}
