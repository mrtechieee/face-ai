import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
    title: "AI Face Fun Analyzer",
    description: "Analyze your face for fun scores and emojis!",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className="antialiased">
                {children}
            </body>
        </html>
    );
}
