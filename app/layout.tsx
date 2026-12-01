
import type { Metadata } from "next";
import "./globals.css";

import {
    Space_Grotesk,
    Plus_Jakarta_Sans,
} from "next/font/google";

import { WhatsAppButton } from "@/app/components/ui/WhatsAppButton";

const spaceGrotesk = Space_Grotesk({
    subsets: ["latin"],
    variable: "--font-space",
    display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-jakarta",
    display: "swap",
});

export const metadata: Metadata = {
    title: "Killa Digital",
    description:
        "Desarrollo web, sistemas personalizados, tiendas online y control de asistencia biométrico.",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
        <body
            className={`
                    ${spaceGrotesk.variable}
                    ${plusJakarta.variable}
                    antialiased
                `}
        >
        {children}

        <WhatsAppButton />
        </body>
        </html>
    );
}
