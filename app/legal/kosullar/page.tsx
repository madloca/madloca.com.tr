import { Metadata } from "next";
import { TermsClient } from "./terms-client";

export const metadata: Metadata = {
    title: "Kullanım Koşulları",
    description: "madloca Kullanım Koşulları ve hizmetlerimizi kullanma şartları.",
};

export default function TermsPage() {
    return <TermsClient />;
}
