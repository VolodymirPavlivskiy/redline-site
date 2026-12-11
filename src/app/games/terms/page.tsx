import Link from "next/link";
import { Prose } from "@/components/Prose";
import { games, gamesLegal, gamesPageMetadata } from "@/content/games";

export const metadata = gamesPageMetadata({
  title: "Terms of Service for Mobile Games",
  description: "The terms for using Redline mobile games on iOS and Android.",
  path: "/games/terms",
});

export default function GamesTermsPage() {
  const email = <a href={`mailto:${gamesLegal.email}`}>{gamesLegal.email}</a>;

  return (
    <Prose>
      <h1>Terms of Service for Redline Mobile Games</h1>
      <p className="updated">Last updated: {gamesLegal.lastUpdated}</p>

      <p>
        These terms are an agreement between you and {gamesLegal.operator}, {gamesLegal.operatorStatus}, trading as “
        {gamesLegal.brand}” (“we”, “us”). They cover all Redline mobile games for iOS and Android:
      </p>
      <ul>
        {games.map((game) => (
          <li key={game.name}>
            {game.name} ({game.platforms})
          </li>
        ))}
      </ul>

      <h2 id="acceptance">Accepting these terms</h2>
      <p>
        By downloading or playing a game, you agree to these terms. If you don&apos;t agree, please don&apos;t use the game.
        Our <Link href="/games/privacy">Privacy Policy</Link> explains how data is handled.
      </p>

      <h2 id="age">Age</h2>
      <p>
        You must be at least 13 years old to play. If you are under 18, or under the age of majority where you live, you
        may play only with the permission of a parent or guardian who has read and accepted these terms.
      </p>

      <h2 id="license">Your license to play</h2>
      <p>
        We give you a limited, non-exclusive, non-transferable, revocable license to install and use the games on devices
        you own or control, for personal, non-commercial use. You must also follow the rules of the store you downloaded
        the game from. The games are licensed to you, not sold.
      </p>

      <h2 id="rules">What you may not do</h2>
      <p>You may not:</p>
      <ul>
        <li>
          reverse engineer, decompile, modify or try to extract the source code of a game, except where the law allows it
          despite this restriction;
        </li>
        <li>cheat, or use bots, hacks, modified versions or other unauthorized software;</li>
        <li>block, bypass or interfere with ads, or get paid features without paying for them;</li>
        <li>generate false ad views or taps, or falsely claim ad rewards;</li>
        <li>copy, sell, rent, distribute or publish a game or its content without our permission;</li>
        <li>use a game to break the law or interfere with its operation or security.</li>
      </ul>

      <h2 id="purchases">In-app purchases</h2>
      <p>
        The games may offer purchases. They are processed by the Apple App Store or Google Play under the store&apos;s own
        terms. The price is shown before you buy, and we don&apos;t receive your payment details.
      </p>
      <p>
        <strong>Remove ads.</strong> This purchase removes ads from the game in which you buy it, except rewarded ads.
        Rewarded ads are optional: you choose to watch them in return for an in-game reward.
      </p>
      <p>
        <strong>Refunds.</strong> Refunds are handled by the store under its rules. For the App Store, use{" "}
        <a href="https://reportaproblem.apple.com/">Apple&apos;s refund request page</a>. For Google Play, see{" "}
        <a href="https://support.google.com/googleplay/answer/2479637">Google Play&apos;s refund policies</a>. This
        doesn&apos;t limit any refund or withdrawal rights you have by law.
      </p>
      <p>
        Purchased items and in-game rewards have no cash value and can&apos;t be exchanged for money or transferred to
        another person, unless the law says otherwise.
      </p>

      <h2 id="ads">Ads</h2>
      <p>
        The games show ads supplied by third parties. We don&apos;t control the products, websites or apps they promote and
        are not responsible for them. Anything you buy from an advertiser is between you and that advertiser. You can read
        about ad data and your choices in the <Link href="/games/privacy#ad-choices">Privacy Policy</Link>.
      </p>

      <h2 id="progress">Game progress and updates</h2>
      <p>
        Your progress is stored on your device. If you delete the game, clear its data or change devices, you may lose it,
        and we may not be able to restore it. We may update, change or stop offering a game or any of its features. Some
        updates may be needed for the game to keep working.
      </p>

      <h2 id="intellectual-property">Intellectual property</h2>
      <p>
        The games, including their code, design, graphics, sound, names and logos, belong to Redline or its licensors and
        are protected by law. These terms give you no rights to them other than the license above. If you send us
        feedback, we may use it to improve the games without owing you payment.
      </p>

      <h2 id="warranties">No warranties</h2>
      <p>
        To the extent the law allows, the games are provided “as is” and “as available”, without warranties of any kind,
        express or implied, including implied warranties of merchantability, fitness for a particular purpose and
        non-infringement. We don&apos;t promise that the games will always be available, secure or free of errors.
      </p>

      <h2 id="liability">Limits on our liability</h2>
      <p>
        To the extent the law allows, we are not liable for indirect, incidental, special or consequential losses, or for
        lost data, progress or profits, arising from your use of the games. To the same extent, our total liability for
        all claims about a game is limited to the amount you paid for that game and its in-app purchases in the 12 months
        before the claim arose.
      </p>
      <p>
        Nothing in these terms excludes or limits liability that can&apos;t be excluded or limited by law, or takes away
        your mandatory rights as a consumer.
      </p>

      <h2 id="termination">Ending this agreement</h2>
      <p>
        You can end this agreement at any time by deleting the games. Your license ends automatically if you seriously
        or repeatedly break these terms. When it ends, you must stop using the games and delete them. Sections that by
        their nature should continue, such as intellectual property, liability and governing law, will still apply.
      </p>

      <h2 id="changes">Changes to these terms</h2>
      <p>
        We may update these terms. We will post the new version here and change the date at the top. If a change is
        significant, we will give reasonable notice in the games or by another suitable method. If you keep playing after
        the new terms take effect, you accept them. If you don&apos;t agree, stop using the games and delete them.
      </p>

      <h2 id="governing-law">Governing law</h2>
      <p>
        These terms are governed by the law of Ukraine. If you are a consumer, this doesn&apos;t take away the mandatory
        protections of the law of the country where you live, or your right to bring a claim in the courts that law gives
        you access to. If you have a problem, please contact us first so that we can try to resolve it.
      </p>

      <h2 id="apple">Additional terms for Apple users</h2>
      <p>If you downloaded a game from the Apple App Store, these terms also apply:</p>
      <ul>
        <li>
          <strong>Who the agreement is with.</strong> This agreement is between you and us, not Apple. We, not Apple, are
          responsible for the game and its content.
        </li>
        <li>
          <strong>License.</strong> You may use the game only on Apple-branded devices that you own or control, as allowed
          by the Usage Rules in the Apple Media Services Terms and Conditions. Other accounts associated with yours may
          also use it through Family Sharing or volume purchasing.
        </li>
        <li>
          <strong>Support.</strong> We are responsible for any maintenance and support. Apple has no obligation to provide
          them.
        </li>
        <li>
          <strong>Warranty.</strong> We are responsible for any warranty that has not been effectively disclaimed. If the
          game fails to meet such a warranty, you may notify Apple, and Apple will refund the purchase price of the game,
          if any. To the maximum extent allowed by law, Apple has no other warranty obligation for the game, and any other
          claims, losses or costs caused by a failure to meet a warranty are our responsibility.
        </li>
        <li>
          <strong>Claims.</strong> We, not Apple, are responsible for handling claims by you or others about the game or
          your use of it. These include product liability claims, claims that the game doesn&apos;t meet a legal or regulatory
          requirement, and claims under consumer protection, privacy or similar laws.
        </li>
        <li>
          <strong>Intellectual property claims.</strong> If someone claims that the game, or your use of it, infringes
          their intellectual property rights, we, not Apple, are responsible for investigating, defending, settling and
          resolving that claim.
        </li>
        <li>
          <strong>Legal compliance.</strong> You confirm that you are not located in a country that is subject to a U.S.
          Government embargo or that the U.S. Government has designated as a “terrorist supporting” country, and that you
          are not on any U.S. Government list of prohibited or restricted parties.
        </li>
        <li>
          <strong>Third-party terms.</strong> You must follow any third-party terms that apply when you use the game, such
          as your agreement with your mobile carrier.
        </li>
        <li>
          <strong>Apple&apos;s rights.</strong> Apple and its subsidiaries are third-party beneficiaries of this agreement.
          Once you accept these terms, Apple has the right, and is deemed to have accepted the right, to enforce them
          against you as a third-party beneficiary.
        </li>
      </ul>

      <h2 id="contact">Contact</h2>
      <p>For questions, complaints or claims about the games, contact:</p>
      <p>
        {gamesLegal.operator}, {gamesLegal.operatorStatus}, trading as “{gamesLegal.brand}”
        <br />
        {gamesLegal.address}
        <br />
        {email}
      </p>
    </Prose>
  );
}
