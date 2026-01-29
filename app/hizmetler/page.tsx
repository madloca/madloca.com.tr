import { Metadata } from "next";
import { ServicesClient } from "./services-client";

export const metadata: Metadata = {
    title: "Hizmetler",
    description:
        "Marka kimliği, web tasarım, performans pazarlama, sosyal medya ve SEO. Markanızın büyümesi için kapsamlı dijital çözümler.",
};

export default function ServicesPage() {
    return <ServicesClient />;
}
