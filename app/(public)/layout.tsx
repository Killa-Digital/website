import { Navbar } from "../components/public/Navbar";
import { Footer } from "../components/public/Footer";
import { WhatsAppButton } from "../components/ui/WhatsAppButton";

export default function PublicLayout({
                                         children,
                                     }: {
    children: React.ReactNode;
}) {
    return (
        <div
            className="
                relative flex min-h-dvh
                w-full flex-col
            "
        >
            <Navbar />

            <main className="min-w-0 flex-1">
                {children}
            </main>

            <Footer />

            <WhatsAppButton />
        </div>
    );
}
