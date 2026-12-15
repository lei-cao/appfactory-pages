import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@/lib/i18n";
import "../../hub.css";
import "../video-studio.css";
import { BASE, CONTACT, localeList, OPERATOR, pageMetadata, Shell } from "../shared";

const PATH = `${BASE}/privacy`;
const TITLE = "Video Studio Privacy Policy";
const DESCRIPTION =
  "How Video Studio, App Factory's internal YouTube publishing tool, uses YouTube API Services and Google account data.";
const UPDATED = "15 December 2026";

export function generateStaticParams() {
  return localeList();
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return pageMetadata(locale, PATH, TITLE, DESCRIPTION);
}

const ext = { target: "_blank", rel: "noopener noreferrer" } as const;

export default async function VideoStudioPrivacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <Shell locale={locale}>
      <p className="muted t-small">Last updated {UPDATED}</p>
      <h1>{TITLE}</h1>
      <p className="t-lead">
        Video Studio is an internal tool operated by {OPERATOR} (&quot;App Factory&quot;, &quot;we&quot;) in
        Singapore. It publishes and measures videos on YouTube channels that App Factory owns. This policy explains what
        it does with data it reaches through Google sign-in and the YouTube API Services.
      </p>

      <h2>YouTube API Services</h2>
      <p>
        Video Studio uses the YouTube API Services. By using Video Studio you agree to be bound by the{" "}
        <a href="https://www.youtube.com/t/terms" {...ext}>
          YouTube Terms of Service
        </a>
        . Google&apos;s handling of data is described in the{" "}
        <a href="http://www.google.com/policies/privacy" {...ext}>
          Google Privacy Policy
        </a>
        .
      </p>

      <h2>Who it is for</h2>
      <p>
        Video Studio has no public sign-up. Only App Factory team members sign in, with Google accounts that own or
        manage our own channels. We do not use it to access anyone else&apos;s YouTube account or data.
      </p>

      <h2>What we access</h2>
      <ul>
        <li>Basic details of the signed-in channel: its id, title and handle.</li>
        <li>
          Videos on that channel: we upload videos and set their titles, descriptions, tags, privacy status, publish
          time, captions and thumbnails, and read their status back.
        </li>
        <li>
          Aggregate statistics from YouTube Analytics for our own channels and videos, such as views, watch time,
          impressions and audience retention. These are totals, not data about individual viewers.
        </li>
      </ul>

      <h2>How we use it</h2>
      <p>
        Only to publish our own videos and to decide what to make next. We do not sell this data, use it for
        advertising, or combine it with data about individual people.
      </p>

      <h2>Where it is stored</h2>
      <p>
        The sign-in tokens and the statistics are stored on App Factory&apos;s own computers, in files readable only
        by the team member who signed in. They are not uploaded to any other service. Statistics are kept as long as
        they are useful for planning videos, and are deleted when the channel is no longer managed with Video Studio.
      </p>

      <h2>Sharing</h2>
      <p>
        We do not share data obtained through the YouTube API Services with any third party, except where the law
        requires it.
      </p>

      <h2>Cookies</h2>
      <p>Video Studio runs on our own computers and stores no cookies on anyone&apos;s device.</p>

      <h2>Revoking access</h2>
      <p>
        A signed-in account can remove Video Studio&apos;s access at any time on the{" "}
        <a href="https://security.google.com/settings/security/permissions" {...ext}>
          Google security settings page
        </a>
        . Once access is removed we delete the stored token, and you can ask us to delete any stored statistics by
        writing to us.
      </p>

      <h2>Contact</h2>
      <p>
        {OPERATOR}, Singapore. Email <a href={`mailto:${CONTACT}`}>{CONTACT}</a>.
      </p>
      <p className="muted t-small">We will update the date above when this policy changes.</p>
    </Shell>
  );
}
