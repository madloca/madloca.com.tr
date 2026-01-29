import { Metadata } from "next";
import { AboutClient } from "./about-client";

export const metadata: Metadata = {
    title: "Hakkımızda",
    description:
        "Dijital kaosun içindeki özel alanınız. Misyonumuz, değerlerimiz ve ekibimiz hakkında bilgi alın.",
};

export default function AboutPage() {
    return <AboutClient />;
}
