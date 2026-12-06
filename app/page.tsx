
import Link from "next/link";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { AnimatedCard } from "@/components/aceternity/AnimatedCard";

const projects = [
  {
    number: "01",
    title: "Sistem Pengelolaan Laundry",
    category: "Web Application",
    description:
      "Aplikasi pengelolaan laundry untuk membantu pencatatan pelanggan, transaksi, data pesanan, dan status pengerjaan laundry.",
    technologies: ["PHP", "MySQL", "HTML", "CSS"],
  },
  {
    number: "02",
    title: "Website Organisasi KSR",
    category: "Organization Website",
    description:
      "Website organisasi Korp Sukarela Institut Teknologi Garut untuk membantu pengelolaan informasi dan kegiatan organisasi.",
    technologies: ["HTML", "CSS", "JavaScript", "LocalStorage"],
  },
  {
    number: "03",
    title: "Personal Portfolio",
    category: "Personal Website",
    description:
      "Website portofolio pribadi untuk memperkenalkan profil, keahlian, pengalaman, dan hasil proyek pengembangan web.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
  },
];

const skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "PHP",
  "MySQL",
  "Next.js",
  "TypeScript",
  "React",
  "Git",
  "GitHub",
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#050816] text-white">

      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-[#050816]/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5">
          <Link href="#home" className="text-xl font-bold tracking-tight">
            Ghina<span className="text-cyan-400">Portfolio.</span>
          </Link>

          <div className="hidden items-center gap-8 text-sm text-gray-300 md:flex">
            <Link href="#home" className="transition hover:text-cyan-400">
              Home
            </Link>
            <Link href="#about" className="transition hover:text-cyan-400">
              About
            </Link>
            <Link href="#skills" className="transition hover:text-cyan-400">
              Skills
            </Link>
            <Link href="#projects" className="transition hover:text-cyan-400">
              Projects
            </Link>
            <Link href="#contact" className="transition hover:text-cyan-400">
              Contact
            </Link>
          </div>

          <a
            href="https://github.com/ghinanataresmi"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-cyan-400/40 px-5 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
          >
            GitHub ↗
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section
        id="home"
        className="relative flex min-h-[650px] items-center justify-center px-6 py-28"
      >
        <Spotlight
          className="-top-40 left-0 md:left-60"
          fill="#06b6d4"
        />

        <div className="relative z-10 mx-auto max-w-4xl text-center">
          <div className="mb-8 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-5 py-2 text-sm text-cyan-300">
            ✦ Welcome to My Personal Portfolio
          </div>

          <p className="mb-5 text-lg text-gray-400">
            Hello, I&apos;m
          </p>

          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl md:text-7xl">
            Ghina Nataresmi
            <span className="mt-2 block text-cyan-400">
              Shofuro.
            </span>
          </h1>

          <h2 className="mt-7 text-xl font-medium text-gray-300 sm:text-2xl">
            Mahasiswa Teknik Informatika
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-gray-400">
            Saya memiliki ketertarikan dalam bidang teknologi informasi,
            pengembangan website, dan desain antarmuka modern.
            Saya senang mempelajari hal baru dan mengembangkan
            berbagai proyek berbasis teknologi.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              href="#projects"
              className="rounded-full bg-cyan-400 px-8 py-3 font-semibold text-[#050816] transition hover:bg-cyan-300"
            >
              Lihat Proyek Saya →
            </Link>

            <Link
              href="#contact"
              className="rounded-full border border-white/20 px-8 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Hubungi Saya
            </Link>
          </div>

          <div className="mt-16 flex justify-center gap-10 text-sm text-gray-400">
            <div>
              <p className="text-2xl font-bold text-cyan-400">03+</p>
              <p>Proyek</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">10+</p>
              <p>Skills</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-cyan-400">IT</p>
              <p>Technology</p>
            </div>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="px-6 py-24">
        <div className="mx-auto grid max-w-6xl gap-14 md:grid-cols-2 md:items-center">

          <div>
            <p className="mb-4 font-semibold uppercase tracking-[0.3em] text-cyan-400">
              About Me
            </p>

            <h2 className="text-3xl font-bold leading-tight sm:text-4xl">
              Mengenal Saya Lebih Dekat
            </h2>

            <p className="mt-7 leading-8 text-gray-400">
              Halo! Saya Ghina Nataresmi Shofuro, mahasiswa
              Program Studi Teknik Informatika di Institut Teknologi Garut.
              Saya memiliki minat untuk mempelajari dunia pemrograman
              dan pengembangan aplikasi berbasis web.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Selama menjalani perkuliahan, saya telah mempelajari
              berbagai teknologi pemrograman dan mengerjakan
              beberapa proyek sebagai sarana untuk mengembangkan
              kemampuan serta pengalaman.
            </p>

            <p className="mt-5 leading-8 text-gray-400">
              Saya terus berusaha meningkatkan kemampuan,
              belajar dari pengalaman, dan mengembangkan
              solusi digital yang bermanfaat.
            </p>
          </div>

          <div className="relative">
            <div className="absolute -inset-3 rounded-3xl bg-gradient-to-r from-cyan-500/20 to-blue-500/20 blur-2xl" />

            <div className="relative rounded-3xl border border-white/10 bg-[#101a30] p-10">
              <div className="flex h-28 w-28 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-400/10 text-5xl font-bold text-cyan-400">
                G
              </div>

              <h3 className="mt-7 text-2xl font-bold">
                Ghina Nataresmi Shofuro
              </h3>

              <p className="mt-2 text-cyan-400">
                Informatics Engineering Student
              </p>

              <div className="mt-8 space-y-4 text-sm text-gray-300">
                <p>🎓 Institut Teknologi Garut</p>
                <p>💻 Web Development</p>
                <p>🌐 Information Technology</p>
                <p>✨ Lifelong Learner</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="border-y border-white/5 bg-[#0a1020] px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <div className="text-center">
            <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
              My Skills
            </p>

            <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
              Teknologi yang Saya Pelajari
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-gray-400">
              Beberapa bahasa pemrograman dan teknologi yang
              saya gunakan dalam proses pembelajaran dan
              pengembangan proyek.
            </p>
          </div>

          <div className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-5">
            {skills.map((skill) => (
              <div
                key={skill}
                className="rounded-2xl border border-white/10 bg-[#111b30] p-6 text-center transition duration-300 hover:-translate-y-2 hover:border-cyan-400/60 hover:bg-cyan-400/10"
              >
                <p className="font-semibold text-gray-200">
                  {skill}
                </p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">

          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
                My Projects
              </p>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl">
                Proyek Unggulan Saya
              </h2>
            </div>

            <p className="max-w-sm text-sm leading-7 text-gray-400">
              Beberapa proyek yang saya kerjakan untuk
              mengembangkan kemampuan dalam bidang teknologi.
            </p>
          </div>

          <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <AnimatedCard key={project.number}>
                <div className="h-full rounded-2xl border border-white/10 bg-[#101a30] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/50">

                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-bold text-cyan-400/50">
                      {project.number}
                    </span>

                    <span className="rounded-full border border-cyan-400/20 bg-cyan-400/10 px-3 py-1 text-xs text-cyan-300">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="mt-8 text-xl font-bold">
                    {project.title}
                  </h3>

                  <p className="mt-4 min-h-28 text-sm leading-7 text-gray-400">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap gap-2">
                    {project.technologies.map((technology) => (
                      <span
                        key={technology}
                        className="rounded-lg bg-white/5 px-3 py-2 text-xs text-gray-300"
                      >
                        {technology}
                      </span>
                    ))}
                  </div>

                </div>
              </AnimatedCard>
            ))}
          </div>

        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="border-t border-white/10 bg-[#0a1020] px-6 py-24">
        <div className="mx-auto max-w-4xl text-center">

          <p className="font-semibold uppercase tracking-[0.3em] text-cyan-400">
            Contact Me
          </p>

          <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
            Mari Terhubung dan
            <span className="block text-cyan-400">
              Berkolaborasi!
            </span>
          </h2>

          <p className="mx-auto mt-7 max-w-xl leading-8 text-gray-400">
            Terima kasih sudah mengunjungi portofolio saya.
            Saya terbuka untuk berbagi pengalaman, belajar,
            dan berkolaborasi dalam pengembangan teknologi.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href="https://github.com/ghinanataresmi"
              target="_blank"
              rel="noreferrer"
              className="rounded-full bg-cyan-400 px-8 py-3 font-semibold text-[#050816] transition hover:bg-cyan-300"
            >
              Kunjungi GitHub ↗
            </a>

            <a
              href="mailto:"
              className="rounded-full border border-white/20 px-8 py-3 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Email Saya
            </a>
          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 text-center text-sm text-gray-500 md:flex-row">
          <p>
            © 2026 Ghina Nataresmi Shofuro. All Rights Reserved.
          </p>

          <p>
            Built with Next.js and Tailwind CSS
          </p>
        </div>
      </footer>

    </main>
  );
}
