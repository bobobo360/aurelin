import type { Metadata } from "next";
import ConsultationClient from "@/components/ConsultationClient";

export const metadata: Metadata = {
  title: "Live Consultation",
  description:
    "Connect with a real watch advisor and view any AURELIN reference from every angle before you decide.",
};

export default function ConsultationPage() {
  return <ConsultationClient />;
}
