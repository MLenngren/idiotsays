import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "LinkedIn Experience Creator",
  description:
    "Turn your worst moments into LinkedIn gold. Because every setback is just a pivot waiting to happen.",
};

export default function LinkedInExperienceCreatorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
