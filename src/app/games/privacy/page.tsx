import Link from "next/link";
import { Prose } from "@/components/Prose";
import { games, gamesLegal, gamesPageMetadata } from "@/content/games";

export const metadata = gamesPageMetadata({
  title: "Privacy Policy for Mobile Games",
  description: "What data Redline mobile games collect, why, who receives it and what choices you have.",
  path: "/games/privacy",
});

export default function GamesPrivacyPage() {
  const email = <a href={`mailto:${gamesLegal.email}`}>{gamesLegal.email}</a>;

  return (
    <Prose>
      <h1>Privacy Policy for Redline Mobile Games</h1>
      <p className="updated">Last updated: {gamesLegal.privacyLastUpdated}</p>

      <p>
        This policy explains what data our mobile games collect, why, who receives it and what choices you have. It
        covers all Redline mobile games for iOS and Android:
      </p>
      <ul>
        {games.map((game) => (
          <li key={game.name}>
            {game.name} ({game.platforms})
          </li>
        ))}
      </ul>

      <h2 id="summary">Summary</h2>
      <ul>
        <li>You don&apos;t need an account to play. Your progress and settings are saved on your device.</li>
        <li>The games show ads through Google AdMob. Google may collect device and ad data.</li>
        <li>
          We use Google Firebase for analytics, crash reports, push notifications and game settings (Remote Config).
        </li>
        <li>
          Leaderboards and achievements run on Apple Game Center or Google Play Games. We send them only your scores and
          achievement progress.
        </li>
        <li>The games don&apos;t collect your name, email address, contacts or precise location.</li>
        <li>Purchases are handled by the App Store or Google Play. We never receive your payment details.</li>
        <li>Where the law requires it, you see personalized ads only if you agree, and you can change your mind.</li>
      </ul>

      <h2 id="who-we-are">Who we are</h2>
      <p>
        The games are operated by {gamesLegal.operator}, {gamesLegal.operatorStatus}, trading as “{gamesLegal.brand}”
        (“we”, “us”). We are the data controller for the personal data described in this policy.
      </p>
      <p>Address: {gamesLegal.address}</p>
      <p>Email: {email}</p>

      <h2 id="data-we-collect">What data is collected</h2>
      <p>
        Through the games, we and our providers collect approximate location (from your IP address), device identifiers,
        advertising data, how you interact with the game, purchase history and diagnostic data. The sections below explain
        each of them. The games don&apos;t collect your name, email address, contacts or precise location.
      </p>

      <h3>Game progress and settings</h3>
      <p>
        The games have no user accounts. Your progress and settings are stored locally on your device, and we don&apos;t
        receive a copy. If you use your device&apos;s backup feature, Apple or Google may include this data in your own
        backup.
      </p>

      <h3>Advertising</h3>
      <p>
        We show ads using Google AdMob (the Google Mobile Ads SDK). Google may collect:
      </p>
      <ul>
        <li>your device&apos;s advertising ID (IDFA on iOS, Google Advertising ID on Android) and similar device or app identifiers;</li>
        <li>your IP address, which can also show your approximate location, such as your country or city;</li>
        <li>device and operating system details, such as model, system version, language and mobile carrier;</li>
        <li>how you interact with ads, such as which ads you saw, tapped or finished watching;</li>
        <li>your consent and tracking choices.</li>
      </ul>
      <p>
        This data is used to show ads, limit how often you see the same ad, measure results, prevent fraud and, where
        allowed, personalize ads. If you buy “Remove ads”, this data may still be processed, because optional rewarded
        ads remain available.
      </p>

      <h3>Analytics, crash reports and game settings</h3>
      <p>We use these Google Firebase services:</p>
      <ul>
        <li>
          <strong>Google Analytics for Firebase</strong> collects usage data, such as sessions, levels played, in-game
          events and purchases made, together with device details, approximate location, an app instance ID and, where
          allowed, the advertising ID.
        </li>
        <li>
          <strong>Firebase Crashlytics</strong> collects crash reports: what the game was doing when it failed, the
          device model and system version, and installation identifiers.
        </li>
        <li>
          <strong>Firebase Remote Config</strong> lets the game download its settings, such as how often ads are shown,
          so that we can change them without an app update. To do this, Firebase uses an installation identifier
          (Firebase installation ID).
        </li>
      </ul>
      <p>
        Google explains this in{" "}
        <a href="https://policies.google.com/technologies/partner-sites">
          How Google uses information from sites or apps that use our services
        </a>
        .
      </p>

      <h3>Notifications</h3>
      <ul>
        <li>
          <strong>Reminders</strong> are scheduled by the game on your device. No data is sent to us or anyone else to
          show them.
        </li>
        <li>
          <strong>Push notifications</strong> are sent through Firebase Cloud Messaging. To deliver them, Google issues a
          token that identifies the game on your device, and we use it only to send notifications.
        </li>
      </ul>
      <p>
        You can turn notifications off at any time in your device&apos;s settings. On iOS and on recent Android versions,
        the game shows notifications only if you allow them.
      </p>

      <h3>Leaderboards and achievements</h3>
      <p>
        Leaderboards and achievements use Apple Game Center on iOS and Google Play Games on Android. If you&apos;re signed
        in to one of these services, the game sends it your scores and achievement progress. That is the only data we
        pass to them. Apple or Google manages your profile and nickname there, and decides who can see your results
        under your settings in that service and its own privacy policy. We don&apos;t receive your Apple Account or Google
        Account details.
      </p>

      <h3>Purchases</h3>
      <p>
        In-app purchases, such as “Remove ads”, are processed by the Apple App Store or Google Play. We don&apos;t receive
        your card number or other payment details. We may receive information about the purchase itself, such as the
        product, date, country and transaction ID, so that we can unlock it and keep accounts.
      </p>

      <h3>Messages you send us</h3>
      <p>If you email us, we receive your email address and whatever you include in your message.</p>

      <h2 id="ad-choices">Personalized ads and your choices</h2>
      <p>
        Where the law requires consent, including in the European Economic Area (EEA), the United Kingdom and
        Switzerland, the game shows a consent message from Google&apos;s User Messaging Platform, and ads are personalized
        only if you agree. On iOS, the game can use your advertising ID
        (IDFA) only if you allow it in Apple&apos;s App Tracking Transparency prompt. If you refuse, you can still play and
        will still see ads, but they will not be personalized.
      </p>
      <p>You can change your choice at any time:</p>
      <ul>
        <li>
          <strong>In the game (EEA, United Kingdom and Switzerland):</strong> open{" "}
          <strong>Settings → Privacy choices</strong> to see the consent choices again and withdraw your consent.
        </li>
        <li>
          <strong>On iOS:</strong> open <strong>Settings → Privacy &amp; Security → Tracking</strong> and turn off
          tracking for the game. The game then can&apos;t access your IDFA.
        </li>
        <li>
          <strong>On Android:</strong> open <strong>Settings → Google → Ads</strong> (on some devices,{" "}
          <strong>Settings → Privacy → Ads</strong>) to reset or delete your advertising ID.
        </li>
      </ul>
      <p>
        Menu names can differ between devices and system versions. Withdrawing consent doesn&apos;t affect processing that
        took place before you withdrew it.
      </p>

      <h2 id="legal-bases">Legal bases (EEA and UK)</h2>
      <p>If the GDPR or UK GDPR applies to you, we rely on these legal bases:</p>
      <table>
        <thead>
          <tr>
            <th>Purpose</th>
            <th>Legal basis</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Personalized ads, and access to the advertising ID</td>
            <td>Your consent</td>
          </tr>
          <tr>
            <td>Analytics</td>
            <td>Your consent where the law requires it; otherwise our legitimate interest in improving the games</td>
          </tr>
          <tr>
            <td>Non-personalized ads, ad measurement and fraud prevention</td>
            <td>
              Our legitimate interest in funding the games and keeping them secure; your consent where the law requires
              it
            </td>
          </tr>
          <tr>
            <td>Crash reports</td>
            <td>Our legitimate interest in keeping the games stable and secure</td>
          </tr>
          <tr>
            <td>Game settings (Firebase Remote Config)</td>
            <td>Our legitimate interest in adjusting the games&apos; settings without an app update</td>
          </tr>
          <tr>
            <td>Push notifications</td>
            <td>Your consent, which you give or withdraw through your device&apos;s notification settings</td>
          </tr>
          <tr>
            <td>Leaderboards and achievements</td>
            <td>Performance of our contract with you, when you choose to use Game Center or Google Play Games</td>
          </tr>
          <tr>
            <td>Providing the game and unlocking purchases</td>
            <td>Performance of our contract with you (the <Link href="/games/terms">Terms of Service</Link>)</td>
          </tr>
          <tr>
            <td>Answering your messages and requests</td>
            <td>Our legitimate interest in helping players, or a legal obligation where one applies</td>
          </tr>
        </tbody>
      </table>

      <h2 id="sharing">Who receives data</h2>
      <p>These companies receive data through the games. Their own privacy policies explain how they handle it:</p>
      <ul>
        <li>
          <strong>Google</strong> (AdMob ads; Google Analytics for Firebase, Crashlytics, Remote Config and Cloud Messaging; Google Play
          and Google Play Games): <a href="https://policies.google.com/privacy">privacy policy</a> and{" "}
          <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>
        </li>
        <li>
          <strong>Apple</strong> (App Store and Game Center):{" "}
          <a href="https://www.apple.com/legal/privacy/">privacy policy</a>
        </li>
      </ul>
      <p>
        We may also disclose data if the law requires it, to protect legal rights, or to a new operator if a game is
        transferred. We don&apos;t sell personal data for money.
      </p>

      <h2 id="international-transfers">International data transfers</h2>
      <p>
        We are based in Ukraine, and our providers process data in the United States and other countries. Privacy laws
        there may differ from those where you live. Google states that it takes part in the EU-U.S. Data
        Privacy Framework, including its UK Extension, and the Swiss-U.S. Data Privacy Framework. Where another safeguard
        is needed, transfers should rely on one recognized by law, such as the European Commission&apos;s standard
        contractual clauses. Email us if you would like to know more.
      </p>

      <h2 id="retention">How long data is kept</h2>
      <ul>
        <li>
          <strong>Progress and settings:</strong> on your device until you delete the game or clear its data. Copies in
          your own backups are kept under your backup settings.
        </li>
        <li>
          <strong>Analytics:</strong> user-level and event-level data for up to 14 months. Aggregated reports that
          don&apos;t identify you may be kept longer.
        </li>
        <li>
          <strong>Crash reports:</strong> 90 days, after which Google begins removing them from its systems.
        </li>
        <li>
          <strong>Firebase installation ID:</strong> kept while the game is installed on your device. After you delete
          the game, Google deletes the related data under its own rules, described in{" "}
          <a href="https://firebase.google.com/support/privacy">Firebase privacy information</a>.
        </li>
        <li>
          <strong>Advertising data:</strong> for the periods Google sets out in{" "}
          <a href="https://policies.google.com/technologies/retention">How Google retains data</a>.
        </li>
        <li>
          <strong>Push notification token:</strong> until it stops being valid, for example after you delete the game.
        </li>
        <li>
          <strong>Leaderboards and achievements:</strong> kept by Apple or Google under their own policies and your
          settings in Game Center or Google Play Games.
        </li>
        <li>
          <strong>Purchase records and emails:</strong> as long as needed to provide the purchase, answer you and meet
          legal obligations, such as tax and accounting rules.
        </li>
      </ul>

      <h2 id="your-rights">Your rights</h2>

      <h3>EEA and United Kingdom</h3>
      <p>Under the GDPR and UK GDPR, you can ask us to:</p>
      <ul>
        <li>give you access to your personal data and a copy of it;</li>
        <li>correct or delete it;</li>
        <li>restrict how it is used;</li>
        <li>transfer it to you or another service in a portable format.</li>
      </ul>
      <p>
        You can also object to processing based on legitimate interest and withdraw your consent at any time. You have the
        right to complain to the data protection authority where you live; in the UK, this is the Information
        Commissioner&apos;s Office.
      </p>

      <h3 id="california">California</h3>
      <p>
        If the CCPA, as amended by the CPRA, applies, you have the right to know what personal information is collected
        and to access, correct and delete it. You can also opt out of its sale or sharing, and we will not treat you
        worse for using your rights.
      </p>
      <p>
        The categories collected are identifiers, internet and app activity, approximate location and purchase
        information. The sections above describe the sources, purposes, recipients and retention periods. We don&apos;t use
        the games to collect sensitive personal information as California law defines it.
      </p>
      <p>
        <strong>Sale and sharing.</strong> We don&apos;t sell personal information for money. However, letting advertising
        partners receive identifiers, approximate location and app and ad activity for personalized ads may count as a
        “sale” or “sharing” under California law. To opt out, turn off tracking or delete your advertising ID as described
        in <a href="#ad-choices">Personalized ads and your choices</a>, or email us with the subject “Do not sell or
        share”. We have no actual knowledge that we sell or share the personal information of anyone under 16.
      </p>
      <p>You may use an authorized agent. We may ask for proof that you gave the agent permission.</p>

      <h3>Ukraine</h3>
      <p>
        Under the Law of Ukraine “On Personal Data Protection”, you have the right to know where your data is and who
        receives it, to access it, to ask for it to be corrected or deleted, to object to its processing and to withdraw
        consent. You can complain to the Ukrainian Parliament Commissioner for Human Rights or go to court.
      </p>

      <h3>Other places</h3>
      <p>You may have similar rights under your local law. You can contact us in the same way, wherever you live.</p>

      <h2 id="requests">How to make a request</h2>
      <p>
        To access or delete your data, or to use any other right, email {email}. Tell us which game you play, whether you
        use iOS or Android, your country and what you would like us to do.
      </p>
      <p>
        Because the games have no accounts, we usually can&apos;t tell which data belongs to you from your name or email
        address. We may ask for more details, such as your advertising ID, and use them only to handle your request. If we
        still can&apos;t identify your data, we will tell you. For data held by Google or Apple, including Game Center and
        Google Play Games data, you can also contact them directly.
      </p>
      <p>
        We reply within 30 days. If a request is complex and the law allows more time, we will tell you within those 30
        days why we need it and when to expect an answer. Requests are free unless the law allows a fee.
      </p>
      <p>To delete the progress and settings stored on your device, delete the game or clear its data.</p>

      <h2 id="children">Children</h2>
      <p>
        The games are not intended for children under 13, and we don&apos;t knowingly collect their personal data. If you
        believe a child under 13 has used a game and data about them was collected, email us at {email}. If we learn that
        we have such data, we will delete it and ask our providers to delete it where needed.
      </p>
      <p>
        In some countries, people older than 13 also need a parent or guardian to consent to the use of their data. If
        that applies to you, ask your parent or guardian to make the privacy choices in the game.
      </p>

      <h2 id="security">Security</h2>
      <p>
        We limit the data we collect, restrict access to our analytics and advertising accounts, and use established
        providers. No method of storing or sending data is completely secure, so we can&apos;t guarantee absolute security.
      </p>

      <h2 id="changes">Changes to this policy</h2>
      <p>
        We may update this policy, for example when we add a game or change a provider. We will post the new version here
        and change the date at the top. If a change is significant, we will give notice in the games or by another
        suitable method, and ask for your consent again where the law requires it.
      </p>

      <h2 id="contact">Contact</h2>
      <p>
        {gamesLegal.operator}, {gamesLegal.operatorStatus}, trading as “{gamesLegal.brand}”
        <br />
        {gamesLegal.address}
        <br />
        {email}
      </p>
      <p>
        See also the <Link href="/games/terms">Terms of Service for Redline mobile games</Link>.
      </p>
    </Prose>
  );
}
