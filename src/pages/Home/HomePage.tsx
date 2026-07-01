import { Hero } from "@/features/landing/Hero/Hero";
import {AppLayout} from "@components/layout/AppLayout.tsx";


export function HomePage() {
  return (
    <>
        <AppLayout>
            <Hero />
        </AppLayout>

    </>
  );
}