import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import ScanField from '@/components/sections/ScanField';
import Hero from '@/components/sections/Hero';
import PipelineTable from '@/components/sections/PipelineTable';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <ScanField>
          <Hero />
          <PipelineTable />
        </ScanField>
        <Projects />
        <Experience />
        <Skills />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
