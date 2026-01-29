import { Metadata } from "next";
import { PrivacyClient } from "./privacy-client";

export const metadata: Metadata = {
    title: "Gizlilik Politikası",
    description: "madloca Gizlilik Politikası ve KVKK uyumluluk bilgileri.",
};

export default function PrivacyPage() {
    return <PrivacyClient />;
}
