import Image from "next/image";

/**
 * Docs body for Redline – Suggested Edits for Confluence.
 * Ported from the old /docs.html. Rendered at /apps/redline-confluence/docs.
 */

function Figure({ src, alt, width, height, caption }: { src: string; alt: string; width: number; height: number; caption: string }) {
  return (
    <figure>
      <Image src={src} alt={alt} width={width} height={height} loading="lazy" unoptimized />
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

export default function RedlineConfluenceDocs() {
  return (
    <>
      <h1>How to use Redline</h1>
      <p>Redline lets anyone who can read a Confluence page suggest a change to its text. People who can edit the page review each suggestion and apply it with one click.</p>

      <h2>Installation</h2>
      <ol>
        <li>A Confluence site administrator installs Redline from the Atlassian Marketplace.</li>
        <li>No configuration is needed. Redline appears on every page as an item in the page byline (under the title) and as <strong>Suggest edit</strong> in the text selection menu.</li>
      </ol>
      <p>Redline is available in English and German and follows each user&apos;s Confluence language.</p>

      <h2>Suggest an edit</h2>
      <p>To suggest edits you need permission to view and comment on the page. Without permission to comment, Suggest edit shows “You need permission to comment on this page to suggest edits.” and the form doesn&apos;t open.</p>
      <ol>
        <li>On a published page, select the text you want to change. The selection must be within a single paragraph, list item or table cell.</li>
        <li>In the toolbar that appears, click <strong>…</strong>, then <strong>Apps → Suggest edit</strong>.</li>
        <li>Enter the new text in <strong>With</strong>, or leave it empty to suggest deleting the text. You can also change the formatting (bold, italic, underline, strikethrough, inline code, text colour) or the block type (normal text, heading 1–6, quote, code block).</li>
        <li>Optionally add a comment for the reviewer.</li>
        <li>Click <strong>Suggest</strong>.</li>
      </ol>
      <p>Redline adds a Confluence inline comment that starts with “Redline suggestion:” on the selected text, so page watchers are notified as usual. The page itself does not change until someone accepts the suggestion.</p>

      <Figure src="/img/redline-01-suggest-edit.gif" alt="Selecting text on a Confluence page and suggesting an edit with Redline" width={1512} height={805} caption="Selecting text and suggesting an edit." />

      <h3>When the text appears more than once</h3>
      <p>If the selected phrase appears several times on the page, Redline asks which occurrence you meant. You can filter the list by the surrounding text, or choose <strong>Replace all</strong> to change every occurrence (up to 200, and without a block-type change). <strong>Whole words only</strong> is on by default: occurrences inside longer words are skipped. Clear it if you want those included.</p>

      <h3>Drafts</h3>
      <p>If the form closes before you send it, for example after a click outside it, your input is kept in your browser for 24 hours. Select the same text again to restore it.</p>

      <h3>Limits</h3>
      <ul>
        <li>Selected text: up to 2,000 characters.</li>
        <li>New text: up to 5,000 characters.</li>
        <li>Comment: up to 2,000 characters.</li>
      </ul>

      <h2>Review suggestions</h2>
      <p>Click <strong>Redline</strong> in the page byline. When suggestions are waiting, the byline shows how many, for example “Redline · 3 open”. The panel lists the suggestions on the page under two tabs: <strong>Open (N)</strong> shows the suggestions waiting for review (open, conflict and revert failed), and <strong>All (N)</strong> shows every suggestion on the page, with the ones waiting for review first. A suggestion you have just acted on stays in the Open tab until you close the panel, so you can see the result.</p>

      <h3>Accept</h3>
      <p><strong>Accept</strong> applies the change to the page as a new page version, made in your name, and resolves the inline comment. If the text under the comment was edited after the suggestion was made, Redline shows the old and current text and asks you to confirm with <strong>Accept anyway</strong>.</p>
      <p>Resolving the suggestion&apos;s inline comment in Confluence also counts as accepting it, on behalf of the person who resolved it. Redline checks comments every 5 minutes, so this can take up to 5 minutes to show. If that person cannot edit the page, the change is not applied and the card says so.</p>

      <Figure src="/img/redline-02-review-accept.gif" alt="Reviewing a suggestion in the Redline panel and accepting it" width={1538} height={784} caption="Reviewing a suggestion and accepting it." />

      <h3>Reject</h3>
      <p><strong>Reject</strong> closes the suggestion without changing the page and resolves the inline comment. The page then reloads, so the highlight and the open count under the title update.</p>

      <Figure src="/img/redline-03-reject.gif" alt="Rejecting a suggestion in the Redline panel; the page reloads, and the open count under the title and the highlight update" width={1538} height={784} caption="Rejecting a suggestion. The page reloads to update the open count." />

      <h3>Revert</h3>
      <p><strong>Revert</strong> undoes an accepted change as a new page version. The suggestion is closed with the status <em>reverted</em>, and its inline comment stays resolved, so the text is not highlighted again. If the applied text has been edited since then, Redline does not overwrite it. The suggestion is marked <em>revert failed</em>, and you can try again or choose <strong>Keep as is</strong>.</p>

      <Figure src="/img/redline-04-revert.gif" alt="Reverting an accepted suggestion in the Redline panel" width={1538} height={784} caption="Reverting an accepted change." />

      <h3>Old Redline comments without a suggestion</h3>
      <p>Below the list you may see a collapsed line such as “3 old Redline comments without a suggestion · Show”. These are Redline inline comments on the page that have nothing left to review: their suggestion is already closed, or its data no longer exists (for example, after the app was reinstalled). Click <strong>Show</strong> to list them. <strong>Dismiss</strong> resolves the comment and removes its highlight from the page; <strong>Show on page</strong> opens the comment. Only people who can edit the page can dismiss comments.</p>

      <h3>Show on page</h3>
      <p><strong>Show on page</strong> opens the page with the suggestion&apos;s inline comment selected.</p>

      <h2>Statuses</h2>
      <table>
        <thead><tr><th>Status</th><th>Meaning</th></tr></thead>
        <tbody>
        <tr><td>open</td><td>Waiting for review.</td></tr>
        <tr><td>accepted</td><td>The change was applied to the page.</td></tr>
        <tr><td>rejected</td><td>The suggestion was closed without changing the page.</td></tr>
        <tr><td>reverted</td><td>The change was applied and later undone.</td></tr>
        <tr><td>conflict</td><td>The change couldn&apos;t be applied, for example because the text is no longer on the page, its exact place can&apos;t be determined, or it crosses a mention or emoji. The card explains the reason. Where possible you can choose the place to apply it, try again or reject it.</td></tr>
        <tr><td>revert failed</td><td>Revert couldn&apos;t undo the change because the applied text has changed since. The change is still on the page.</td></tr>
        </tbody>
      </table>

      <h2>The “Redline reviews” page</h2>
      <p>Open <strong>Apps → Redline reviews</strong> in Confluence to see <strong>Awaiting my review</strong>: suggestions across the site on pages you can edit. You can filter by status, space key and author, and accept or reject suggestions directly from the list. Choose another status, or <strong>all</strong>, to see suggestions that are already closed.</p>

      <Figure src="/img/redline-05-reviews-page.gif" alt="The Redline reviews page: switching the status filter from open to all, which shows suggestions in every status on pages the user can edit" width={1538} height={784} caption="The Redline reviews page: the open queue, then all statuses." />

      <h2>Permissions</h2>
      <table>
        <thead><tr><th>Who</th><th>What they can do</th></tr></thead>
        <tbody>
        <tr><td>Can view only</td><td>See all suggestions on the page, with their text, status and author. Can&apos;t suggest edits.</td></tr>
        <tr><td>Can view and comment on the page</td><td>Everything above, plus suggest edits. Each suggestion is added as an inline comment on the page.</td></tr>
        <tr><td>Can edit the page</td><td>Everything above, plus Accept, Reject and Revert. See the page&apos;s suggestions in <em>Redline reviews</em>.</td></tr>
        </tbody>
      </table>
      <p>Redline uses Confluence&apos;s own permissions. Every action runs as the signed-in user, so Confluence checks access the same way it does in its own interface.</p>

      <h2 id="known-limitations">Known limitations</h2>
      <ul>
        <li><strong>Published pages only.</strong> Suggestions work on the published version of a page. If the page was just edited, reload it before selecting text.</li>
        <li><strong>Plain text selections.</strong> The selection can&apos;t include mentions, emoji, line breaks or other non-text elements, and must stay within one paragraph, list item or table cell.</li>
        <li><strong>Whole words only.</strong> With this option on (the default), Replace all skips occurrences inside longer words.</li>
        <li><strong>Show on page doesn&apos;t always scroll.</strong> Confluence opens the inline comment, but whether the page scrolls to it is up to Confluence. Redline runs in a sandboxed frame and can&apos;t scroll the page itself.</li>
        <li><strong>Resolving a comment is detected with a delay.</strong> Confluence sends no event when an inline comment is resolved, so Redline checks every 5 minutes.</li>
        <li><strong>An empty box behind the Suggest edit dialog.</strong> Confluence opens app dialogs from the selection menu inside a small container of its own. Redline keeps it as small as it can, but Confluence may still show it as an empty white box behind the dialog, especially when the selected text is in the lower half of the page. Closing that container would close the dialog too.</li>
        <li><strong>Right after an update.</strong> When a Redline update adds new search options, Confluence prepares them for a few minutes. During that time <em>Redline reviews</em> may show “Search is being prepared after an update” for the <strong>all</strong> filter; the other statuses keep working.</li>
        <li><strong>Some formatting combinations aren&apos;t possible</strong>, such as inline code with other formatting, or a block-type change in a task or decision.</li>
      </ul>
    </>
  );
}
