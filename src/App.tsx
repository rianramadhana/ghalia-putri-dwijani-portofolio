/* eslint-disable @typescript-eslint/ban-ts-comment */
// @ts-nocheck

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./components/ui/card";
import { Button } from "./components/ui/button";
import {
  Heart,
  BookOpen,
  Monitor,
  Sparkles,
  User,
  Map,
  Menu,
  X,
  Mail,
  Instagram,
  Globe,
  PhoneCall,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "./components/ui/tooltip";
import { toast } from "sonner";

const data = {
  en: {
    nav: ["Home", "About", "Skills", "Contact"],
    loading: "Ghalia's Space...",
    badge: "✨ 10th Grade Student @ MAN 1 Banda Aceh",
    greeting: "Hi! I'm",
    desc: "I’m really into learning and always excited to try new things. I believe that if I keep trying and never give up, I can achieve anything I dream of.",
    btnPrimary: "Get to know me",
    btnSecondary: "My Skills",
    aboutTitle: "About Me",
    quote: "Learning can come from anywhere.",
    aboutP1:
      "My name's Ghalia Putri Dwijani, a student at MAN 1 Banda Aceh who has a strong determination to keep progressing and developing myself. I always try to use my time in positive ways that can increase my knowledge and enrich my experience.",
    aboutP2:
      "I enjoy the process of discovering new things and see every opportunity as a chance to grow into a better person. For me, learning can come from anywhere—through daily activities, the surrounding environment, and the people I meet.",
    aboutP3:
      "I realize that the journey toward the future is still long, so I continue to improve my abilities and prepare myself to achieve the goals I dream of. I believe that with consistency and strong enthusiasm, every effort I make will lead to meaningful results in the future.",
    skillsTitle: "Skill & Development",
    skillsDesc:
      "Focusing on subjects and skills that will help me grow into a better version of myself.",
    skills: [
      {
        title: "Geography & Biology",
        desc: "I study geography and biology to expand my knowledge about living things on Earth, including the natural environment, animals, and humans.",
      },
      {
        title: "Computer Skills",
        desc: "I started learning computers from the basics and gradually moving to more advanced levels, so it will make things easier for me in the future.",
      },
      {
        title: "Personal Growth",
        desc: "I focus on improving myself and building better communication skills so I can express my ideas clearly and confidently. I will also be more active in class.",
      },
    ],
    contactTitle: "Let's Connect!",
    contactDesc:
      "I'm always open to discussing new things, learning opportunities, or just having a nice chat.",
    footer: "Made with ❤️ by Ghalia Putri Dwijani © 2026",
  },
  id: {
    nav: ["Beranda", "Tentang", "Keahlian", "Kontak"],
    loading: "Ruang Ghalia...",
    badge: "✨ Siswi Kelas 10 @ MAN 1 Banda Aceh",
    greeting: "Hai! Saya",
    desc: "Saya sangat suka belajar dan selalu antusias mencoba hal baru. Saya percaya jika saya terus berusaha dan pantang menyerah, saya bisa mencapai apa pun yang saya impikan.",
    btnPrimary: "Kenali saya lebih jauh",
    btnSecondary: "Keahlian Saya",
    aboutTitle: "Tentang Saya",
    quote: "Belajar bisa datang dari mana saja.",
    aboutP1:
      "Nama saya Ghalia Putri Dwijani, seorang siswi di MAN 1 Banda Aceh yang memiliki tekad kuat untuk terus maju dan mengembangkan diri. Saya selalu berusaha menggunakan waktu saya dengan cara positif yang dapat menambah wawasan dan memperkaya pengalaman.",
    aboutP2:
      "Saya menikmati proses menemukan hal-hal baru dan melihat setiap kesempatan sebagai peluang untuk tumbuh menjadi pribadi yang lebih baik. Bagi saya, belajar bisa datang dari mana saja—melalui aktivitas sehari-hari, lingkungan sekitar, maupun orang-orang yang saya temui.",
    aboutP3:
      "Saya menyadari bahwa perjalanan menuju masa depan masih panjang, sehingga saya terus mengasah kemampuan dan mempersiapkan diri untuk mencapai cita-cita yang saya impikan. Saya percaya bahwa dengan konsistensi dan semangat yang kuat, setiap usaha yang dilakukan akan membuahkan hasil yang bermakna di masa depan.",
    skillsTitle: "Keahlian & Pengembangan",
    skillsDesc:
      "Fokus pada pelajaran dan keterampilan yang membantu saya berkembang menjadi versi yang lebih baik.",
    skills: [
      {
        title: "Geografi & Biologi",
        desc: "Saya belajar geografi dan biologi untuk memperluas pengetahuan tentang makhluk hidup di Bumi, termasuk lingkungan alam, hewan, dan manusia.",
      },
      {
        title: "Keterampilan Komputer",
        desc: "Saya mulai belajar komputer dari dasar dan secara bertahap pindah ke tingkat yang lebih lanjut, sehingga akan memudahkan saya di masa depan.",
      },
      {
        title: "Pengembangan Diri",
        desc: "Saya fokus memperbaiki diri dan membangun kemampuan komunikasi yang lebih baik agar saya bisa menyampaikan ide dengan jelas dan percaya diri. Saya juga akan lebih aktif di kelas.",
      },
    ],
    contactTitle: "Mari Terhubung!",
    contactDesc:
      "Saya selalu terbuka untuk berdiskusi tentang hal baru, peluang belajar, atau sekadar mengobrol santai.",
    footer: "Dibuat dengan ❤️ oleh Ghalia Putri Dwijani © 2026",
  },
};

export default function Portfolio() {
  const [isLoading, setIsLoading] = React.useState(true);
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const [lang, setLang] = React.useState("id");

  const t = data[lang];
  const navIds = ["home", "about", "skills", "contact"];

  React.useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const toggleLanguage = () => {
    setLang(lang === "en" ? "id" : "en");
  };

  if (isLoading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-rose-50">
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="flex flex-col items-center gap-4 text-rose-400"
        >
          <Heart className="h-14 w-14 fill-current" />
          <h2 className="text-xl font-medium tracking-wide">{t.loading}</h2>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#fffcfd] text-slate-800 font-sans selection:bg-rose-200">
      <nav className="fixed top-0 z-50 w-full bg-white/80 backdrop-blur-md border-b border-rose-100 shadow-sm">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-2xl font-extrabold text-rose-500 flex items-center gap-2"
          >
            <Sparkles className="h-6 w-6" /> GP.
          </motion.span>

          <div className="hidden md:flex gap-8 items-center text-sm font-bold text-slate-600">
            {t.nav.map((item, index) => (
              <a
                key={item}
                href={`#${navIds[index]}`}
                className="hover:text-rose-500 transition-colors"
              >
                {item}
              </a>
            ))}
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-2 bg-rose-50 text-rose-600 px-4 py-2 rounded-full hover:bg-rose-100 transition-all ml-4"
            >
              <Globe className="h-4 w-4" /> {lang === "en" ? "ID" : "EN"}
            </button>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1 bg-rose-50 text-rose-600 px-3 py-1.5 rounded-full text-sm font-bold"
            >
              <Globe className="h-4 w-4" /> {lang.toUpperCase()}
            </button>
            <button
              className="text-slate-600 focus:outline-none"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? (
                <X className="h-7 w-7" />
              ) : (
                <Menu className="h-7 w-7" />
              )}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-rose-100"
            >
              <div className="flex flex-col px-6 py-4 space-y-4 text-center font-bold text-slate-600">
                {t.nav.map((item, index) => (
                  <a
                    key={item}
                    href={`#${navIds[index]}`}
                    onClick={() => setIsMenuOpen(false)}
                    className="hover:text-rose-500 transition-colors py-2"
                  >
                    {item}
                  </a>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="container mx-auto px-6 pt-32 pb-16 space-y-40 overflow-hidden">
        <section
          id="home"
          className="min-h-[75vh] flex flex-col-reverse md:flex-row items-center justify-between gap-12 mt-4 md:mt-10 scroll-mt-32"
        >
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex-1 space-y-6 text-center md:text-left"
          >
            <span className="inline-block px-5 py-2 rounded-full bg-rose-100 text-rose-700 text-sm font-bold tracking-wide">
              {t.badge}
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-800 tracking-tight leading-tight">
              {t.greeting} <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-rose-400 to-pink-600">
                Ghalia Putri Dwijani
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 leading-relaxed max-w-xl mx-auto md:mx-0 text-justify">
              {t.desc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center md:justify-start">
              <Button
                asChild
                className="bg-rose-500 hover:bg-rose-600 text-white rounded-full px-8 py-6 text-base font-semibold shadow-lg shadow-rose-200 transition-all hover:-translate-y-1"
              >
                <a href="#about">{t.btnPrimary}</a>
              </Button>
              <Button
                asChild
                variant="outline"
                className="border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 rounded-full px-8 py-6 text-base font-semibold transition-all"
              >
                <a href="#skills">{t.btnSecondary}</a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="flex-1 flex justify-center items-center relative"
          >
            <div className="absolute w-70 h-70 md:w-100 md:h-100 bg-linear-to-tr from-pink-200 to-rose-100 rounded-full blur-3xl opacity-60 animate-pulse"></div>
            <div className="relative w-64 h-64 md:w-80 md:h-80 bg-linear-to-br from-rose-300 to-pink-400 rounded-full flex items-center justify-center text-white shadow-2xl overflow-hidden border-8 border-white">
              <img src="/gp-image.jpeg" alt="GP" />
            </div>
          </motion.div>
        </section>

        <section id="about" className="max-w-5xl mx-auto scroll-mt-32">
          <div className="grid md:grid-cols-12 gap-10 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-5 relative hidden md:block"
            >
              <div className="w-full h-125 bg-rose-100 rounded-[2rem] overflow-hidden relative">
                <div className="absolute inset-0 bg-linear-to-t from-rose-300/50 to-transparent">
                  <img src="/gp-image.png" alt="GP" />
                </div>
                <div className="absolute bottom-8 left-8 right-8 bg-white/90 backdrop-blur p-6 rounded-2xl shadow-sm">
                  <p className="font-bold text-rose-600 text-lg">"{t.quote}"</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8 }}
              className="md:col-span-7 space-y-8"
            >
              <div className="flex items-center gap-3">
                <User className="h-8 w-8 text-rose-500" />
                <h2 className="text-4xl font-extrabold text-slate-800">
                  {t.aboutTitle}
                </h2>
              </div>
              <div className="text-slate-600 leading-relaxed space-y-6 text-lg text-justify">
                <p
                  dangerouslySetInnerHTML={{
                    __html: t.aboutP1.replace(
                      "Ghalia Putri Dwijani",
                      "<span class='font-semibold text-rose-500'>Ghalia Putri Dwijani</span>",
                    ),
                  }}
                ></p>
                <p>{t.aboutP2}</p>
                <p>{t.aboutP3}</p>
              </div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="max-w-6xl mx-auto scroll-mt-32">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
            className="flex flex-col items-center gap-4 mb-16"
          >
            <Sparkles className="h-10 w-10 text-rose-400" />
            <h2 className="text-4xl font-extrabold text-slate-800 text-center">
              {t.skillsTitle}
            </h2>
            <p className="text-slate-500 text-center max-w-2xl">
              {t.skillsDesc}
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: <Map className="h-8 w-8" />, data: t.skills[0] },
              { icon: <Monitor className="h-8 w-8" />, data: t.skills[1] },
              { icon: <BookOpen className="h-8 w-8" />, data: t.skills[2] },
            ].map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                whileHover={{ y: -10 }}
                className="h-full"
              >
                <Card className="border-none shadow-lg shadow-rose-100/50 bg-white rounded-[2rem] h-full overflow-hidden group">
                  <div className="h-2 w-full bg-gradient-to-r from-rose-300 to-pink-400 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                  <CardHeader className="pt-8 pb-4 px-8">
                    <div className="h-16 w-16 bg-rose-50 rounded-2xl flex items-center justify-center mb-6 text-rose-500 group-hover:bg-rose-500 group-hover:text-white transition-colors duration-300">
                      {skill.icon}
                    </div>
                    <CardTitle className="text-2xl text-slate-800 font-bold">
                      {skill.data.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="px-8 pb-8 text-slate-600 leading-relaxed text-justify">
                    {skill.data.desc}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="max-w-4xl mx-auto scroll-mt-32 text-center bg-rose-50/50 rounded-[3rem] p-10 md:p-20 border border-rose-100"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <h2 className="text-4xl font-extrabold text-slate-800">
              {t.contactTitle}
            </h2>
            <p className="text-lg text-slate-600 max-w-xl mx-auto">
              {t.contactDesc}
            </p>
            <div className="flex justify-center gap-6 pt-4">
              <Tooltip>
                <TooltipTrigger asChild>
                  <button
                    className="cursor-pointer h-14 w-14 bg-white rounded-full flex items-center justify-center text-rose-500 shadow-sm hover:shadow-md hover:scale-110 transition-all border border-rose-100"
                    onClick={() => {
                      window.navigator.clipboard.writeText("+62-823-7964-7911");
                      toast.success("Disalin");
                    }}
                  >
                    <PhoneCall className="h-6 w-6" />
                  </button>
                </TooltipTrigger>

                <TooltipContent side={"bottom"}>
                  <p className="font-mono">+62-823-7964-7911</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href="mailto:ghaliaptdwijani@gmail.com"
                    target="_blank"
                    className="h-14 w-14 bg-white rounded-full flex items-center justify-center text-rose-500 shadow-sm hover:shadow-md hover:scale-110 transition-all border border-rose-100"
                    onClick={() => {
                      window.navigator.clipboard.writeText(
                        "ghaliaptdwijani@gmail.com",
                      );
                      toast.success("Disalin");
                    }}
                  >
                    <Mail className="h-6 w-6" />
                  </a>
                </TooltipTrigger>

                <TooltipContent side={"bottom"}>
                  <p className="font-mono">ghaliaptdwijani@gmail.com</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger asChild>
                  <a
                    href="https://www.instagram.com/ghaliaptr._"
                    target="_blank"
                    className="h-14 w-14 bg-white rounded-full flex items-center justify-center text-rose-500 shadow-sm hover:shadow-md hover:scale-110 transition-all border border-rose-100"
                    onClick={() => {
                      window.navigator.clipboard.writeText(
                        "instagram.com/ghaliaptr._",
                      );
                      toast.success("Disalin");
                    }}
                  >
                    <Instagram className="h-6 w-6" />
                  </a>
                </TooltipTrigger>

                <TooltipContent side={"bottom"}>
                  <p className="font-mono">instagram.com/ghaliaptr._</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </motion.div>
        </section>
      </main>

      <footer className="border-t border-rose-100 bg-white py-10 mt-20 text-center">
        <p className="text-slate-500 font-medium">{t.footer}</p>
      </footer>
    </div>
  );
}
