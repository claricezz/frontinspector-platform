import { Hero } from "@/features/landing/Hero/Hero";
import { Navbar } from "@/components/ui/navigation/Navbar/Navbar";


export function HomePage() {
  return (
    <>
      <Navbar />
      <Hero />
    </>
  );
}