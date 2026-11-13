import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "Killa Digital",
    description: "Desarrollo de Software y Sistemas Web",
};

export default function RootLayout({
                                       children,
                                   }: {
    children: React.ReactNode;
}) {
    return (
        <html lang="es">
        <body className="antialiased">
        {children}
        </body>
        </html>
    );
}