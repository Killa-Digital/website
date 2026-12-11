import { Navbar } from '../components/public/Navbar';
import { Footer } from '../components/public/Footer';
import { WhatsAppButton } from '../components/ui/WhatsAppButton';
import { ChristmasDecorations } from '../components/ui/ChristmasDecorations';

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-dvh w-full flex-col">
      <Navbar />

      <div className="min-w-0 flex-1">{children}</div>

      <Footer />

      <WhatsAppButton />

      <ChristmasDecorations />
    </div>
  );
}
