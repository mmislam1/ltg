import type { Metadata } from "next";
import LandingPage from "./landingPage";

export const metadata: Metadata = {
  title: "Lose To Gain | Build habits that last",
  description:
    "Plan your meals, follow daily nutrition, and see your progress over time with Lose To Gain.",
};

export default function Home() {
  return <LandingPage />;
}
