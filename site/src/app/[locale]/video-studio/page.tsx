import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, localePrefix } from "@/lib/i18n";
import "../hub.css";
import "./video-studio.css";
import { BASE, CONTACT, localeList, OPERATOR, pageMetadata, Shell } from "./shared";

const TITLE = "Video Studio";
const DESCRIPTION =
  "Video Studio is App Factory's internal tool for publishing and measuring videos on its own YouTube channels, such as Odd Organism.";

export function generateStaticParams() {
  return localeList();
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, BASE, TITLE, DESCRIPTION);
}

export default async function VideoStudio({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const prefix = localePrefix(locale);
  return (
    <Shell locale={locale}>
      <p className="muted t-small">App Factory · internal tool</p>
      <h1>{TITLE}</h1>
      <p className="t-lead">{DESCRIPTION}</p>
      <h2>What it does</h2>
      <ul>
        <li>Uploads finished videos to our own channels as private, with titles, descriptions, captions and thumbnails.</li>
        <li>Schedules those videos to go public only after a person on our team approves them.</li>
        <li>Reads view and audience statistics for our own channels so we can decide what to make next.</li>
      </ul>
      <h2>Who uses it</h2>
      <p>
        Video Studio is not a public product and has no sign-up. It is used only by the App Factory team, signed in
        with Google accounts that own or manage our channels. It uses the YouTube API Services; by using it you agree
        to the{" "}
        <a href="https://www.youtube.com/t/terms" target="_blank" rel="noopener noreferrer">
          YouTube Terms of Service
        </a>
        .
      </p>
      <p>
        Read the <a href={`${prefix}${BASE}/privacy`}>Video Studio Privacy Policy</a>. Questions:{" "}
        <a href={`mailto:${CONTACT}`}>{CONTACT}</a>. Operated by {OPERATOR}, Singapore.
      </p>
    </Shell>
  );
}
