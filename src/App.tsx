import { useState } from "react";
import StageCard from "@/components/StageCard";

export default function App() {
  const [activeStage, setActiveStage] = useState(1);

  return (
    <div className="min-h-screen">
      <header className="bg-[#0b2f25] px-6 py-16 text-center text-emerald-50">
        <h1 className="font-quran text-4xl font-bold sm:text-5xl">
          مدرسة الخاتمات
        </h1>
        <p className="mx-auto mt-4 max-w-2xl text-emerald-200 leading-relaxed">
          منهج متكامل على خمس مراحل لخاتمات القرآن الكريم — المرحلة الأولى:
          عشرة أسابيع من الأساس إلى الإحسان.
        </p>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <nav
          aria-label="المراحل"
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {[1, 2, 3, 4, 5].map((id) => (
            <button
              key={id}
              onClick={() => setActiveStage(id)}
              className={
                "rounded-full px-4 py-2 text-sm font-medium transition-colors " +
                (activeStage === id
                  ? "bg-emerald-900 text-emerald-50"
                  : "bg-white text-emerald-900 hover:bg-emerald-50")
              }
            >
              المرحلة {["الأولى", "الثانية", "الثالثة", "الرابعة", "الخامسة"][id - 1]}
            </button>
          ))}
        </nav>

        <StageCard activeId={activeStage} />
      </main>

      <footer className="border-t border-emerald-900/10 px-6 py-8 text-center text-sm text-emerald-900/60">
        مدرسة الخاتمات — جميع الحقوق محفوظة ©{" "}
        {new Date().getFullYear()}
      </footer>
    </div>
  );
}
