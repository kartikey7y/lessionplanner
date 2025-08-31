import Sidebar from "@/components/sidebar";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "dashboard",
    description: "Generate pdl based topic ",
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <main className="flex">
            <section>
                <Sidebar />
            </section>
            {children}
        </main>
    );
}
