import { PageBackground } from "./PageBackground";
import {Navbar} from "@/components";

export function AppLayout({ children }: { children: React.ReactNode }) {
    return (
        <PageBackground>
            <Navbar />
            <main>{children}</main>
        </PageBackground>
    );
}