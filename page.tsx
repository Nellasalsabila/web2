import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <section className="flex flex-col md:flex-row items-center justify-center h-screen bg-red px-8 md:px-20">
      <div className="flex justify-center md:w-1/3 mb-8 md:mb-0 ">
        <div className="w-48 h-48 md:w-64 md:h-64 rounded-full overflow-hidden border-4 border-rose-300 shadow-lg">
          <img
            src="baale.jpg"
            alt="baale"
            width={256}
            height={256}
            className="object-cover w-full h-full"
          />
        </div>
      </div>
      <div className="md:w-1/2 text-center md:text-left space-y-4">
        <h2 className="text-4xl md:text-6xl font-bold text-rose-900">
          Hi, I'm Baale
        </h2>
        <p className="text-rose-800 text-lg font-semibold">
          Indonesian actor and singer
        </p>
        <p className="text-rose-700 text-base md:text-lg leading-relaxed max-w-lg">
          Iqbaal Dhiafakhri Ramadhan is an Indonesian actor and singer known for
          his roles in films such as "Dilan 1990" and "Dilan 1991," as well as
          being a member
        </p>

        <Link
          href="https://www.instagram.com/iqbaal.e/"
          className="inline-block mt-6 px-8 py-3 bg-rose-900 text-white font-semibold rounded-lg hover:bg-rose-950 transition"
        >
          Contact Me
        </Link>
      </div>
    </section>
  );
}
