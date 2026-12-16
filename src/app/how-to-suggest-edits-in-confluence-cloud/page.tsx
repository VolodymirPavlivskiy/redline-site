import { Prose } from "@/components/Prose";
import { pageMetadata } from "@/lib/site";

// Ported from how-to-suggest-edits-in-confluence-cloud.md. The values below
// come from its frontmatter; the body is carried over word for word.
const page = {
  path: "/how-to-suggest-edits-in-confluence-cloud",
  title: "How to suggest edits in Confluence Cloud",
  description:
    "Confluence Cloud has no built-in suggesting mode. Here are the native options for proposing changes to a page, where each one falls short, and how to add Google Docs-style suggested edits.",
  lastUpdated: { iso: "2026-12-16", text: "16 December 2026" },
};

const marketplaceUrl = "https://marketplace.atlassian.com/apps/2701447576";

export const metadata = pageMetadata({
  title: page.title,
  description: page.description,
  path: page.path,
});

export default function HowToSuggestEditsPage() {
  return (
    <Prose>
      <h1>{page.title}</h1>
      <p className="updated">
        Last updated: <time dateTime={page.lastUpdated.iso}>{page.lastUpdated.text}</time>
      </p>

      <p>
        You found a wrong number in a spec, an outdated step in a runbook or a typo in a policy. The page isn&apos;t
        yours, so you don&apos;t want to edit it directly. You want to propose the change and let the owner decide, the
        way suggesting mode works in Google Docs or track changes works in Word.
      </p>
      <p>
        Confluence Cloud doesn&apos;t have that mode built in. A public feature request for it (
        <a href="https://jira.atlassian.com/browse/CONFCLOUD-82676">CONFCLOUD-82676</a>) is still gathering interest as
        of December 2026. This guide covers the options you have today, what each one is good for, and how to get real
        suggested edits with accept and reject.
      </p>

      <h2 id="inline-comment">Option 1: Leave an inline comment</h2>
      <p>This is the standard native answer.</p>
      <ol>
        <li>Open the published page (not the editor).</li>
        <li>Select the text you want to change.</li>
        <li>
          Click the comment icon in the toolbar that appears and write what should change, for example: &quot;Should be
          30 days, not 14.&quot;
        </li>
        <li>
          Click <strong>Save</strong>. The page owner and watchers get a notification.
        </li>
      </ol>
      <p>
        <strong>Good for:</strong> questions, discussion, changes that need context.
      </p>
      <p>
        <strong>Where it falls short:</strong> the comment describes the change but doesn&apos;t make it. The owner has
        to open the editor, find the spot and retype your wording, then resolve the comment. With ten comments on one
        page, that&apos;s ten manual edits, and mistakes creep in while copying.
      </p>

      <h2 id="edit-directly">Option 2: Edit the page and rely on version history</h2>
      <p>If you have edit permission, you can make the change yourself.</p>
      <ol>
        <li>
          Click <strong>Edit</strong>, change the text and click <strong>Update</strong>.
        </li>
        <li>
          The owner can open <strong>Version history</strong> from the page menu (<strong>…</strong>), compare versions
          and restore the previous one if they disagree.
        </li>
      </ol>
      <p>
        <strong>Good for:</strong> small fixes in pages your team edits freely.
      </p>
      <p>
        <strong>Where it falls short:</strong> the change is live before anyone reviews it. Restoring a version is all
        or nothing, so rejecting one of several edits means redoing the others by hand. And many readers who spot
        mistakes don&apos;t have edit permission at all.
      </p>

      <h2 id="approvals">Option 3: Request approval for the whole page</h2>
      <p>
        In 2026 Atlassian started an open beta of <strong>Approvals</strong> in Confluence for Premium and Enterprise
        plans. An author can ask reviewers to approve a page, and a space admin can block publishing until the approval
        is done.
      </p>
      <p>
        <strong>Good for:</strong> formal sign-off on policies, release notes and other controlled documents.
      </p>
      <p>
        <strong>Where it falls short:</strong> approvals work at the level of the whole page. A reviewer can approve or
        request changes, but can&apos;t propose a specific new wording that the owner accepts with one click. It&apos;s
        also not available on Free or Standard plans during the beta.
      </p>

      <h2 id="suggested-edits">Option 4: Add suggested edits with an app</h2>
      <p>
        If you want suggesting mode itself, with a concrete replacement for a piece of text that the owner accepts or
        rejects, you need a Marketplace app. We built{" "}
        <a href={marketplaceUrl}>Redline – Suggested Edits for Confluence</a> for exactly this.
      </p>

      <h3>Suggest an edit</h3>
      <ol>
        <li>Open any published page.</li>
        <li>Select the text you want to change.</li>
        <li>
          In the selection toolbar, open <strong>…</strong> → <strong>Apps</strong> → <strong>Suggest edit</strong>.
        </li>
        <li>
          Type the replacement and an optional note, then click <strong>Suggest</strong>.
        </li>
      </ol>
      <p>
        The page stays exactly as it was. Your suggestion appears as a comment on the text it changes, so people
        watching the page get the usual Confluence notification.
      </p>

      <h3>Review and accept</h3>
      <ol>
        <li>
          Click <strong>Redline</strong> in the page byline, under the title, to open the review panel.
        </li>
        <li>Each suggestion shows the current text, the proposed text and the note.</li>
        <li>
          Click <strong>Accept</strong> to apply the change as a new page version under your name, or{" "}
          <strong>Reject</strong> to close it. <strong>Revert</strong> undoes an accepted change later.
        </li>
      </ol>
      <p>
        To process suggestions in bulk, open <strong>Apps → Redline reviews</strong> for every suggestion on pages you
        can edit, or <strong>Redline suggestions</strong> in a space&apos;s sidebar for that space only. The{" "}
        <strong>Decision log</strong> tab records who accepted or rejected what and when, and exports to CSV.
      </p>

      <h3>Who can do what</h3>
      <p>
        Redline follows Confluence permissions. Anyone who can comment on a page can suggest an edit. Only people who can
        edit the page can accept it, and the new version is created in their name, so version history shows who made
        each change.
      </p>

      <h2 id="which-option">Which option should you use?</h2>
      <table className="stack-on-mobile">
        <thead>
          <tr>
            <th>You want to…</th>
            <th>Use</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Ask a question or discuss a change</td>
            <td>Inline comment</td>
          </tr>
          <tr>
            <td>Fix a typo on a page your team edits freely</td>
            <td>Edit directly</td>
          </tr>
          <tr>
            <td>Get formal sign-off before a page is published</td>
            <td>Approvals (Premium and Enterprise)</td>
          </tr>
          <tr>
            <td>Propose exact wording that the owner accepts in one click</td>
            <td>Suggested edits with Redline</td>
          </tr>
        </tbody>
      </table>

      <h2 id="faq">FAQ</h2>
      <div className="faq">
        <h3>Does Confluence Cloud have a suggesting mode like Google Docs?</h3>
        <p>
          Not natively. Inline comments let you describe a change, but someone still has to make it by hand. Suggested
          edits with accept and reject need an app.
        </p>

        <h3>Can people without edit permission suggest changes?</h3>
        <p>
          With inline comments, yes, as long as they can comment. With Redline, anyone who can comment can suggest an
          edit; accepting it requires edit permission.
        </p>

        <h3>Does a suggestion change the page?</h3>
        <p>
          No. With Redline the page is untouched until someone with edit permission accepts the suggestion. Accepting
          creates a normal page version, so it appears in version history like any other edit.
        </p>

        <h3>Where is the data stored?</h3>
        <p>
          Redline runs on Atlassian Forge and carries the Runs on Atlassian badge: suggestions are stored in
          Atlassian-hosted storage and nothing is sent to external servers.
        </p>

        <h3>How much does it cost?</h3>
        <p>
          Redline has a free trial on the <a href={marketplaceUrl}>Atlassian Marketplace</a>. See the listing&apos;s
          Pricing tab for current prices.
        </p>
      </div>

      <p className="cta">
        <a href={marketplaceUrl}>Try Redline free on the Atlassian Marketplace</a>
        <span aria-hidden="true"> · </span>
        <a href="https://youtu.be/3Fm-Czqsj-E">Watch the demo</a>
      </p>
    </Prose>
  );
}
