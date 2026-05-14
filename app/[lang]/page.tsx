import About from "@/components/home/About";
import Experience from "@/components/home/Experience";
import Hero from "@/components/home/Hero";
import ProjectsPreview from "@/components/home/ProjectsPreview";
import Skills from "@/components/home/Skills";

export default function HomePage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Sidebar */}
        <aside className="lg:col-span-1 ">
          <About />
        </aside>

        {/* Main content */}
        <section className="lg:col-span-2 space-y-14">
          <Hero />
          <Skills />
          <Experience />
          <ProjectsPreview />
        </section>
      </div>
    </main>
  );
}
