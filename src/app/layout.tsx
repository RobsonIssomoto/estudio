import type { Metadata } from "next";
import { Atkinson_Hyperlegible, Bricolage_Grotesque } from "next/font/google";
import { Header } from "@/components/header";
import { WhatsAppFloat } from "@/components/whatsapp-float";
import { site } from "@/config/site";
import { themeScript } from "@/lib/theme";
import "./globals.css";

const atkinson = Atkinson_Hyperlegible({
  variable: "--font-atkinson",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const bricolage = Bricolage_Grotesque({
  variable: "--font-bricolage",
  subsets: ["latin"],
  axes: ["wdth", "opsz"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Sites para pequenos negócios`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: site.name,
    title: `${site.name} | Sites para pequenos negócios`,
    description: site.description,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: o script de tema adiciona a classe "dark" antes do React.
    <html
      lang="pt-BR"
      className={`${atkinson.variable} ${bricolage.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <Header />
        {children}
        <footer className="border-border text-muted-foreground border-t py-10">
          <div className="mx-auto flex max-w-6xl flex-wrap justify-between gap-4 px-6 text-base">
            <span>© {site.name}. Sites para pequenos negócios.</span>
            <span>Fotos: Unsplash</span>
          </div>
        </footer>
        <WhatsAppFloat />
      </body>
    </html>
  );
}
