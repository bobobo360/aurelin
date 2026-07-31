import type { Metadata } from "next";
import LiveAuctionRoom from "@/components/LiveAuctionRoom";

export const metadata: Metadata = {
  title: "Live Bidding Room",
  description:
    "A preview of the AURELIN live auction room — real-time bidding, auto bids, and the automatic extension rule.",
};

export default function LiveAuctionPage() {
  return <LiveAuctionRoom />;
}
