/**
 * Privacy policy for Redline – Suggested Edits for Confluence.
 * Carried over word for word from the old /privacy.html; only the heading
 * levels changed, because it is now one section of the shared /privacy page.
 * Its title, "Privacy policy", is the h1 of that page.
 */

export default function RedlineConfluencePrivacy() {
  return (
    <>
      <p className="updated">Last updated: 17 December 2026</p>

      <p>This policy describes what the Redline app for Confluence Cloud stores, where it stores it and who can see it. It covers only what the app itself does. Confluence and the Atlassian platform are covered by <a href="https://www.atlassian.com/legal/privacy-policy">Atlassian&apos;s privacy policy</a>.</p>

      <h3>Summary</h3>
      <ul>
        <li>Redline runs entirely on Atlassian Forge. It has no servers of its own and sends no data outside your Atlassian site.</li>
        <li>It stores suggestions, a decision log, review prompt state and reminder settings and counts in Forge storage.</li>
        <li>People are identified by their Atlassian account ID. Redline does not collect names, email addresses or avatars, but the page text and reviewer comments it stores can contain names or @mentions.</li>
        <li>App logs contain IDs and error codes. They do not contain suggestion text, comments or page content.</li>
      </ul>

      <h3>Where data is stored</h3>
      <p>All app data is stored in <a href="https://developer.atlassian.com/platform/forge/storage/">Forge storage</a>, which Atlassian hosts for each installation of the app. Redline&apos;s manifest declares no external fetch permissions (egress) and no remote back ends. The app&apos;s code only calls the Confluence REST API of the site where it is installed. Actions that people take in Redline run on behalf of the signed-in user. Background tasks that have no signed-in user run as the Redline app: reading the inline comments of open suggestions every five minutes, sending the weekly personal data report and, since version 3.6.0, posting the daily reminders. If the five-minute check, or someone opening the Redline panel, finds that a person has resolved a suggestion&apos;s comment, Redline applies the suggested change to the page on behalf of the person who resolved it, with that person&apos;s permissions. If the change cannot be applied, Redline reopens the comment. Redline never changes a page as the app.</p>

      <h3>What Redline stores</h3>

      <h4>Suggestions (Forge storage)</h4>
      <p>Each suggestion is one record of the custom entity <code>suggestion</code>, stored under the key <code>&lt;pageId&gt;:&lt;suggestionId&gt;</code>. A record can contain the following attributes.</p>
      <table>
        <thead><tr><th>Group</th><th>Attributes</th><th>What it is</th></tr></thead>
        <tbody>
        <tr><td>Location</td><td><code>id</code>, <code>pageId</code>, <code>spaceKey</code>, <code>pageTitle</code>, <code>commentId</code>, <code>markerRef</code>, <code>location</code>, <code>section</code></td><td>The suggestion ID, the page and space it belongs to (for a personal space, the space key contains the owner&apos;s account ID), the page title, the ID of the Confluence inline comment created for it, and the block type and heading it sits under.</td></tr>
        <tr><td>Suggested change</td><td><code>exact</code>, <code>prefix</code>, <code>suffix</code>, <code>replacement</code>, <code>comment</code>, <code>kind</code>, <code>format</code>, <code>marks</code>, <code>blockType</code>, <code>blockRecord</code>, <code>emptyFields</code></td><td>The selected text and a short amount of text around it, the proposed new text, the optional comment, and any proposed formatting or block-type change. For a block-type change, full copies of the block are kept, including any @mentions in it.</td></tr>
        <tr><td>Applying and reverting</td><td><code>originalNodes</code>, <code>appliedNodes</code>, <code>insertedText</code>, <code>anchorAfter</code>, <code>targets</code>, <code>conflictTargets</code>, <code>matchIndex</code>, <code>matchCount</code>, <code>replaceAll</code>, <code>twins</code></td><td>Copies of the affected page fragment before and after the change, so the change can be reverted, and which occurrences of the text the suggestion affects.</td></tr>
        <tr><td>People</td><td><code>author</code>, <code>resolvedBy</code>, <code>revertedBy</code>, <code>conflictBy</code></td><td>Atlassian account IDs of the person who made the suggestion and the people who accepted, rejected or reverted it.</td></tr>
        <tr><td>Status and history</td><td><code>status</code>, <code>createdAt</code>, <code>pageVersion</code>, <code>resolvedAt</code>, <code>acceptedInVersion</code>, <code>revertedAt</code>, <code>revertedInVersion</code>, <code>conflictReason</code>, <code>conflictAt</code>, <code>conflictAction</code>, <code>lockedAt</code>, <code>events</code></td><td>The status (open, accepted, rejected, conflict, reverted), timestamps, page version numbers and a short history. <code>events</code> keeps the 20 most recent entries, each with an event name, a timestamp and an account ID.</td></tr>
        </tbody>
      </table>
      <p>Page fragments, surrounding text and reviewer comments are stored as written. They can therefore contain people&apos;s names, other personal details that someone typed on the page, or @mentions, which include the mentioned person&apos;s account ID.</p>

      <h4>Decision log (Forge storage, since version 3.5.0)</h4>
      <p>One record of the custom entity <code>decision</code> per Accept, Reject or Revert, stored under the key <code>&lt;pageId&gt;:&lt;suggestionId&gt;:&lt;decision&gt;</code>: the decision and when it was made, where it was made (page panel, <em>Redline reviews</em>, space page or inline comment), the page ID, page title, space key (for a personal space, the space key contains the owner&apos;s account ID), suggestion ID, when the suggestion was created, the page version after Accept or Revert, and the account IDs of the person who decided and the person who suggested. Suggestion text, comments and page fragments are not copied into the log.</p>

      <h4>Review prompt state (Forge storage, since version 3.5.0)</h4>
      <p>Per account ID, under the key <code>review-prompt:&lt;accountId&gt;</code>: the number of accepted suggestions (up to 3), the person&apos;s answer (“reviewed”, “not now” with a date until which the prompt stays hidden, or “don&apos;t ask again”) and when it was last updated.</p>

      <h4>Reminders (Forge storage, since version 3.6.0)</h4>
      <p>Per space where a space admin has saved the reminder settings, under the key <code>reminder-settings:&lt;spaceId&gt;</code> (the numeric space ID): whether reminders are on, the number of days (3, 7 or 14) and when the settings were last saved. Redline does not store who saved them.</p>
      <p>Per suggestion that has received a reminder, under the key <code>reminder:&lt;suggestionId&gt;</code>: how many reminders were sent (at most 2) and when the last one was sent. These records contain no account IDs, names or suggestion text.</p>

      <h4>Other Forge storage keys</h4>
      <ul>
        <li><code>migration:suggestion-entity-v1</code>: a flag with a timestamp and a count, recording that suggestions from older app versions were moved to the format above.</li>
        <li><code>sugg:*</code>: the format used by older app versions. Redline moves these records to the current format and then deletes them.</li>
      </ul>

      <h4>In the user&apos;s browser</h4>
      <ul>
        <li><strong>Unsent drafts (localStorage).</strong> While someone fills in the Suggest edit form, Redline saves what they have entered in their own browser, under the key <code>redline:draft:&lt;pageId&gt;:&lt;first 200 characters of the selected text&gt;</code>. This lets them restore the draft if the form closes by accident. The draft is deleted when the suggestion is sent, when they discard it or when they clear the form. Redline ignores drafts older than 24 hours, but they stay in the browser until they are overwritten or the user clears site data. Drafts never leave the browser.</li>
        <li><strong>Reload marker (sessionStorage).</strong> The key <code>redline:reloaded</code> holds up to 50 suggestion IDs, so that the page is not reloaded twice after the same change. The browser clears it when the tab is closed.</li>
      </ul>

      <h4>In Confluence itself</h4>
      <p>Redline also writes ordinary Confluence content. Except for reminders and for comments reopened by the five-minute check, it does so on behalf of the user who performs each action:</p>
      <ul>
        <li>an inline comment for each suggestion, starting with “Redline suggestion:”, created by the suggestion&apos;s author (suggesting an edit requires permission to comment on the page), then resolved or reopened as the suggestion changes status;</li>
        <li>page edits when a suggestion is accepted or reverted, saved as new page versions with the version message “Redline: accepted suggestion” or “Redline: reverted suggestion”;</li>
        <li>since version 3.6.0, if a space admin turns reminders on: a reply in the thread of a suggestion&apos;s inline comment, posted by the Redline app (not on behalf of a person) once the suggestion has been open for the chosen number of days, and at most twice per suggestion. The reply @mentions the page owner, or the page&apos;s last editor if the owner cannot be determined or wrote the suggestion, so Confluence sends them a notification. It says how long the suggestion has been waiting and links to the page. It does not contain the suggestion text. Reminders never change the page.</li>
      </ul>
      <p>This content belongs to your Confluence site, follows your site&apos;s permissions and stays there if the app is removed.</p>

      <h4>What Redline does not store</h4>
      <p>Redline does not collect names, email addresses, avatars or any other profile data from Atlassian. Confluence displays names from account IDs when a page is shown. Redline does not use analytics, tracking or cookies.</p>

      <h3>Who can see the data</h3>
      <ul>
        <li><strong>Users of your site.</strong> Anyone who can view a page can see the suggestions on it in the Redline panel, with their text, status and author. Only people who can edit the page can accept, reject or revert them. The <em>Redline reviews</em> page lists suggestions only on pages the viewer can edit.</li>
        <li><strong>Decision log and space page.</strong> The decision log and the space page show records only for pages the viewing user can edit. CSV export is built in the user&apos;s browser and identifies people by account ID only.</li>
        <li><strong>Reminder settings (since version 3.6.0).</strong> Only admins of a space can see and change the reminder settings of that space.</li>
        <li><strong>The app&apos;s back end.</strong> Forge storage can only be read by Redline&apos;s own functions running on Atlassian&apos;s infrastructure, within your installation.</li>
        <li><strong>The developer.</strong> Redline has no feature that sends stored data to the developer, and Forge does not give app developers direct access to the storage of a customer&apos;s installation. The developer can see app logs, described below.</li>
      </ul>

      <h3>How long data is kept</h3>
      <p>Suggestions are kept, including closed ones, for as long as the app is installed, so the history and the Revert action remain available. Redline does not delete suggestions automatically. The only exception is that if saving a new suggestion fails part-way, the incomplete record and its comment are removed.</p>
      <p>When the app is uninstalled, its Forge storage for your site is deleted by Atlassian according to <a href="https://developer.atlassian.com/platform/forge/storage-reference/hosted-storage-data-lifecycle/">Atlassian Forge data retention rules</a>. The Confluence comments and page versions described above stay in Confluence. Drafts in a user&apos;s browser stay there until that user clears site data.</p>
      <p>Decision log records, review prompt state, reminder settings and reminder counts are kept while the app is installed and are deleted with the rest of Forge storage on uninstall. Reminder replies are Confluence comments and stay in Confluence.</p>

      <h3>Closed Atlassian accounts</h3>
      <p>Redline takes part in Atlassian&apos;s <a href="https://developer.atlassian.com/platform/forge/user-privacy-guidelines/">personal data reporting</a>. Once a week it sends Atlassian the account IDs it stores (authors of suggestions, the people who accepted, rejected or reverted them, owners of personal spaces whose pages have suggestions, and people @mentioned in stored block copies), each with the time Redline last stored data about that person. Only account IDs and timestamps are sent; no suggestion text, page content or names.</p>
      <p>When Atlassian reports that an account has been closed, Redline replaces that account ID in every stored suggestion with the placeholder <code>deleted-user</code>, and the Redline panel and the <em>Redline reviews</em> page show the person as “Former user”. An @mention of that person in a stored block copy is replaced with the text “Former user”, without the account ID. A personal space key is not changed, because it is the key Confluence uses for the space. The suggestions themselves stay, so the page history remains understandable. When Atlassian reports that an account&apos;s details have changed, Redline does nothing, because it keeps no profile data of its own to update.</p>
      <p>Since version 3.5.0, the weekly report also includes the account IDs in the decision log and in review prompt state. When an account is closed, Redline replaces its account ID in decision log records (who decided and who suggested) with <code>deleted-user</code> and keeps the records; a personal space key in them is not changed. The review prompt state of that account is deleted.</p>
      <p>Reminder settings and reminder counts (since version 3.6.0) contain no account IDs, so they are not part of the report and need no change when an account is closed.</p>
      <p>This applies to Redline&apos;s own storage. Inline comments (including reminder replies and the @mentions in them) and page versions are Confluence content and are handled by Confluence.</p>
      <h3>Logs</h3>
      <p>Redline writes diagnostic logs to Forge&apos;s logging service (<code>forge logs</code>). Atlassian keeps these logs for a limited period and makes them available to the developer through the Atlassian developer console, subject to your site&apos;s log access settings. Log entries can contain:</p>
      <ul>
        <li>the name of the action performed and its result code;</li>
        <li>Atlassian account IDs, page IDs, space keys, suggestion IDs and comment IDs;</li>
        <li>the field names (not the values) sent by the app&apos;s interface;</li>
        <li>error messages, including shortened error responses from Confluence (up to 500 characters), which normally contain only an error description.</li>
      </ul>
      <p>Logs do not contain suggestion text, replacement text, comments or page content.</p>

      <h3>Your requests</h3>
      <p>Site administrators can remove all of Redline&apos;s stored data by uninstalling the app. To ask about the data Redline stores, or to request help deleting specific suggestions, contact <a href="mailto:support@redline-inc.com">support@redline-inc.com</a>. For data held by Confluence itself, contact your site administrator or Atlassian.</p>

      <h3>Changes to this policy</h3>
      <p>If a future version of Redline changes what it stores or where, this page will be updated before that version is released, and the date at the top will change.</p>
    </>
  );
}
