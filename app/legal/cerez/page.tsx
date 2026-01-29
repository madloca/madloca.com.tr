import { Metadata } from "next";
import { CookiesClient } from "./cookies-client";

export const metadata: Metadata = {
    title: "Çerez Politikası",
    description: "madloca Çerez Politikası ve web sitemizde çerezleri nasıl kullandığımız.",
};

export default function CookiesPage() {
    return <CookiesClient />;
}
