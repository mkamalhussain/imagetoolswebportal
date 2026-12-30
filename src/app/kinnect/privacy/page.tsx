import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kinnect AI Privacy Policy',
  description:
    'How the Kinnect AI Android app collects, uses, stores and deletes family messages, voice notes, tasks, location and Google account data.',
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Kinnect AI Privacy Policy',
    description:
      'How the Kinnect AI Android app collects, uses, stores and deletes family messages, voice notes, tasks, location and Google account data.',
    type: 'website',
    url: 'https://freetoolbox.app/kinnect/privacy',
  },
  alternates: {
    canonical: 'https://freetoolbox.app/kinnect/privacy',
  },
  robots: {
    index: false,
    follow: true,
  },
};

const updated = '12 November 2026';

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">{title}</h2>
      <div className="text-gray-700 dark:text-gray-300 space-y-4">{children}</div>
    </section>
  );
}

export default function KinnectPrivacyPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4 text-center">
            Kinnect AI Privacy Policy
          </h1>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-10">
            <strong>Last updated:</strong> {updated}
          </p>

          <Section title="1. Who this covers">
            <p>
              This policy covers the Kinnect AI Android application and the service behind it
              (together, &quot;Kinnect&quot;, &quot;the app&quot;). It is written for the people who
              use the app and for the members of their circles. It explains what is collected, why,
              where it is stored, and how to have it removed.
            </p>
            <p>
              Kinnect is currently a closed beta. There are no advertising partners in the app and
              no data is sold.
            </p>
          </Section>

          <Section title="2. Information you give the app">
            <p>
              <strong>Account details.</strong> An email address and password, or, if you choose
              &quot;Continue with Google&quot;, the basic profile Google returns for the account you
              pick: your name, email address, profile photo and Google account identifier. We never
              receive your Google password.
            </p>
            <p>
              <strong>Circle membership.</strong> The circles you create or join, the name you are
              shown by, your role in the circle, and invitations you accept.
            </p>
            <p>
              <strong>Content you post.</strong> Messages, voice notes, tasks, calendar entries and
              any photo or audio you attach to an SOS alert. This is stored so the other members of
              your circle can see it.
            </p>
            <p>
              <strong>Optional location.</strong> Location is only sent while you have location
              sharing switched on for a circle, and only for as long as the window you chose. You
              can also define safe zones; the app records when a device enters or leaves one.
            </p>
          </Section>

          <Section title="3. Information the app generates">
            <p>
              A device push token, used to deliver notifications and SOS alerts through Google
              Firebase Cloud Messaging; a record of notification deliveries; AI-generated
              suggestions, summaries and digests derived from circle messages; and ordinary service
              logs needed to run and secure the servers.
            </p>
            <p>
              The app does not use advertising identifiers and contains no third-party advertising or
              behavioural tracking SDKs.
            </p>
          </Section>

          <Section title="4. Google account data">
            <p>
              If you sign in with Google, the app requests only your basic profile plus your email
              address. It does not request access to Gmail, Drive, Calendar, Contacts or any other
              Google service, and it cannot read anything in your Google account beyond that
              profile.
            </p>
            <p>
              Kinnect&apos;s use and transfer to any other app of information received from Google
              APIs will adhere to the{' '}
              <a
                className="text-blue-600 dark:text-blue-400 underline"
                href="https://developers.google.com/terms/api-services-user-data-policy"
                rel="noopener noreferrer"
                target="_blank"
              >
                Google API Services User Data Policy
              </a>
              , including the Limited Use requirements.
            </p>
            <p>
              Your Google profile is used to identify your account and to show your name and photo to
              the other members of your circle, in the same way an email sign-up would.
            </p>
          </Section>

          <Section title="5. How the AI features use your content">
            <p>
              To find commitments in a conversation, the app sends recent messages from that circle,
              along with its rolling summary, to Google&apos;s Gemini API. The same content is used
              to write the evening digest and to answer questions you ask about your own circle.
            </p>
            <p>
              Only messages from the circle the feature is working on are sent, only as much recent
              history as the feature needs, and nothing from other circles or from your device. The
              AI proposes; a person always approves a task or event before it exists. Processing is
              governed by Google&apos;s terms for the Gemini API.
            </p>
          </Section>

          <Section title="6. Who processes it">
            <p>
              <strong>Google</strong> provides account sign-in, the AI models, and push notification
              delivery. <strong>Oracle Cloud Infrastructure</strong> hosts the application servers and
              the database. Media such as voice notes and SOS attachments is stored on those servers.
            </p>
            <p>
              No other organisation receives your content, and none of these providers is permitted to
              use it for their own advertising.
            </p>
          </Section>

          <Section title="7. How long it is kept">
            <p>
              Chat history is kept so circles can look back at what was decided. Older messages are
              moved to an archival tier after a period and can still be searched; a nightly database
              backup is kept for 14 days.
            </p>
            <p>
              Photos and audio attached to an SOS alert are kept for a limited retention period and
              can be deleted earlier by the person who sent them. Location points are retained only
              for as long as the location feature needs them.
            </p>
            <p>
              If you ask for your account to be deleted, your account record, your membership and the
              content you posted are removed, and the circle is told who left.
            </p>
          </Section>

          <Section title="8. Your choices">
            <p>
              You can turn location sharing off at any time, stop sharing to a particular circle,
              leave a circle, delete an SOS attachment early, and ask for a copy of what the service
              holds about you or for its deletion. Requests go to{' '}
              <a
                className="text-blue-600 dark:text-blue-400 underline"
                href="mailto:kamal.hussain@gmail.com"
              >
                kamal.hussain@gmail.com
              </a>{' '}
              and are answered within 30 days.
            </p>
          </Section>

          <Section title="9. Children and guardian-managed members">
            <p>
              Kinnect is built for households, so a circle can contain a member who is managed by a
              guardian. A guardian-managed account is set up and overseen by an adult member, who is
              responsible for the content shared from it. The app is not directed at children under
              13, and an account for a child should only exist because an adult created it.
            </p>
          </Section>

          <Section title="10. Security">
            <p>
              Traffic between the app and the servers is encrypted in transit, the database is not
              reachable from the public internet, and access to the servers is restricted. No system
              is perfectly secure, so keep your password to yourself and sign out on a device you no
              longer use.
            </p>
          </Section>

          <Section title="11. Changes to this policy">
            <p>
              If the app starts collecting something new, this page changes before the release that
              does it, and the date at the top changes with it.
            </p>
          </Section>

          <Section title="12. Contact">
            <p>
              Questions about this policy, or about your data, go to{' '}
              <a
                className="text-blue-600 dark:text-blue-400 underline"
                href="mailto:kamal.hussain@gmail.com"
              >
                kamal.hussain@gmail.com
              </a>
              .
            </p>
          </Section>

          <p className="mt-10 text-gray-600 dark:text-gray-400">
            <Link href="/kinnect" className="text-blue-600 dark:text-blue-400 underline">
              Back to Kinnect AI
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
