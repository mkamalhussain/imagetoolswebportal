import type { Metadata } from 'next';
import { DEFAULT_OG_IMAGE } from "@/lib/seo";
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Kinnect AI',
  description:
    'Kinnect AI is the AI co-pilot for family life: a private family chat that turns what you say into tasks, events and reminders you approve.',
  openGraph: {
    images: [DEFAULT_OG_IMAGE],
    title: 'Kinnect AI - The AI co-pilot for family life',
    description:
      'A private family chat that turns the things you say into tasks, events and reminders, always as a suggestion you approve.',
    type: 'website',
    url: 'https://freetoolbox.app/kinnect',
  },
  alternates: {
    canonical: 'https://freetoolbox.app/kinnect',
  },
  robots: {
    index: false,
    follow: true,
  },
};

const features = [
  {
    title: 'Family chat and voice notes',
    body: 'One place for the household to talk, send voice notes, and keep the record of what was decided.',
  },
  {
    title: 'Commitments become tasks',
    body: 'When someone says "I will pick up the groceries on Friday", the app offers a task or calendar event. Nothing is created until a person approves it.',
  },
  {
    title: 'Circles with roles',
    body: 'Separate circles for each household or group, with guardian-managed members for children and older relatives.',
  },
  {
    title: 'Location, only when shared',
    body: 'Opt-in location sharing with time limits, plus safe zones that tell the circle when someone arrives or leaves.',
  },
  {
    title: 'An evening digest',
    body: 'A short summary of what was decided and what is coming up, delivered at a sensible hour in your own timezone.',
  },
  {
    title: 'SOS with a visible countdown',
    body: 'A deliberate, cancellable alert that reaches the circle before it captures any photo or audio.',
  },
];

export default function KinnectPage() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-blue-600 dark:text-blue-400 mb-3">
            Closed beta for Android
          </p>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
            Kinnect AI
          </h1>
          <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
            The AI co-pilot for family life.
          </p>

          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Kinnect AI is a private family app. Families chat and share voice notes, and the AI
            reads the conversation for commitments: who is collecting whom, what needs buying,
            which appointment is coming up. Each one arrives as a suggestion card with an
            approve or dismiss button. The AI never creates, moves or deletes anything on its
            own.
          </p>

          <p className="text-gray-700 dark:text-gray-300 mb-8">
            Your circle&apos;s messages are visible only to its members. Location is shared only
            while the person sharing has switched it on, and the app is transparent about every
            AI step it takes.
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            What it does
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 mb-10">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="rounded-lg border border-gray-200 dark:border-gray-700 p-4"
              >
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed">
                  {feature.body}
                </p>
              </div>
            ))}
          </div>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Getting the app
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            Kinnect AI is in closed beta on Android. It is installed from an APK shared with
            invited testers rather than from Google Play, so an invitation link or file is needed
            before the app can be set up. Anyone in the beta can sign in with an email address and
            password, or continue with a Google account.
          </p>
          <p className="text-gray-700 dark:text-gray-300 mb-8">
            To ask about the beta, write to{' '}
            <a
              className="text-blue-600 dark:text-blue-400 underline"
              href="mailto:kamal.hussain@gmail.com"
            >
              kamal.hussain@gmail.com
            </a>
            .
          </p>

          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
            Privacy
          </h2>
          <p className="text-gray-700 dark:text-gray-300 mb-4">
            The app handles family conversations and location, so the rules are written plainly
            and do not change between releases.
          </p>
          <p className="text-gray-700 dark:text-gray-300">
            <Link
              href="/kinnect/privacy"
              className="text-blue-600 dark:text-blue-400 underline"
            >
              Read the Kinnect AI privacy policy
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
