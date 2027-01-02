# Handover

## 1. Connect the editor (once, about five minutes)

The person who owns the GitHub repository does this.

1. Go to https://app.pagescms.org and sign in with GitHub.
2. Install the Pages CMS app, and give it access to this repository only.
3. Open the repository in Pages CMS. The forms are already set up.
4. Open **Collaborators** and invite the client by email. They do not need a GitHub account.
5. Make one small test change and check that it reaches the website.

## 2. Before launch

- [ ] The client has approved the texts. These were drafted for this site and need a close look: the four Method stages, and the connecting text in the case studies.
- [ ] The quote in the Focus USA project is approved by the person quoted. It is shortened from the original, and its French version is a translation.
- [ ] A native speaker has read the French.
- [ ] The four topics in the Focus USA gallery are right.
- [ ] Real project pictures replace the stand-ins, and **Show the note about illustrations** is off in each finished project.
- [ ] The dates of the SLGO and Serafino projects are filled in. They show a place for now.
- [ ] The people on the team page agree to be listed.
- [ ] **Settings and contact** has an email address. Until then the contact panel leads to the contact page of the current site.
- [ ] Switch on **The site is approved** in the settings. This removes the concept notes and lets search engines list the site.

## 3. Use the client's own domain

1. On GitHub, open **Settings > Pages** and enter the domain. GitHub shows the DNS records to add.
2. Open **Settings > Secrets and variables > Actions > Variables** and add `SITE_PATH` with the value `/`.
3. In the editor, change **Address of this website** to the new address, ending with `/`.

## 4. Move the repository to the client

1. On GitHub, open **Settings > General > Transfer ownership**.
2. Change the two links in `public/edit/index.html` to the new owner's name.
3. Repeat part 1 with the new owner's account.
4. If the site is not on its own domain yet, its address changes with the owner. Update **Address of this website**.

## What the site depends on

| Service                 | For                                    | If it stops                                                                                 |
| ----------------------- | -------------------------------------- | ------------------------------------------------------------------------------------------- |
| GitHub and GitHub Pages | Keeping the files and showing the site | The site is plain static files. Any web host can show the folder made by `npm run generate` |
| Pages CMS               | The editing forms                      | Edit the JSON files in `content/` directly on GitHub                                        |
| YouTube or Vimeo        | Only if a Video section is used        | That video does not play                                                                    |

Fonts are part of the site, so nothing is requested from Google. The site sets no cookies and has no tracking.
It keeps one thing in the visitor's browser: the chosen language.

Fonts: Geist and Geist Mono, under the SIL Open Font License.
