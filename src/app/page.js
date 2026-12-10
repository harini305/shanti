import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Shanti from '@/components/Shanti';
import Immersions from '@/components/Immersions';
import Practices from '@/components/Practices';
import Stay from '@/components/Stay';
import Plan from '@/components/Plan';
import Contact from '@/components/Contact';
import Motion from '@/components/Motion';

export default function Home() {
  return (
    <>
      <a className="skip" href="#shanti">Skip to content</a>
      <Header />
      <main>
        <Hero />
        <Shanti />
        <Immersions />
        <Practices />
        <Stay />
        <Plan />
        <Contact />
      </main>
      <Motion />
    </>
  );
}
