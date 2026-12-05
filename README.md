# Ken Wallace Playbooks: setup guide

This is your playbook website. It has a home page with every issue, one page per playbook, an email signup and a PayPal button.

All the settings you'll change are in **one file: `src/site.config.js`**.

---

## 1. Put it online (GitHub + Vercel, both free)

1. Make a free account at **github.com**.
2. Click **New repository**, name it `ken-wallace-playbooks`, and click **Create repository**.
3. On the new repository page, click **uploading an existing file**. Drag in everything from this folder **except** `node_modules` and `dist` (if you see them). Click **Commit changes**.
4. Make a free account at **vercel.com** and choose **Continue with GitHub**.
5. Click **Add New → Project**, pick `ken-wallace-playbooks`, and click **Deploy**. Vercel detects that it's an Astro site, so you don't need to change any settings.
6. After about a minute you'll get a live link like `ken-wallace-playbooks.vercel.app`.

From then on, any change you save on GitHub goes live by itself within a minute.

---

## 2. Connect the email signup (Kit, free up to 10,000 subscribers)

Kit is the email tool. Your site's signup form sends emails straight into Kit, and you write and send newsletters from Kit.

1. Make a free account at **kit.com** using kenwallace.ventures@gmail.com.
2. Go to **Grow → Landing Pages & Forms → Create new → Form**, then pick **Inline** and any template. The design doesn't matter, because your site uses its own form.
3. Click **Publish** (or **Embed**), then choose the **HTML** option.
4. In the code Kit shows you, find the part that says `action="https://app.kit.com/forms/…/subscriptions"`. Copy **only the link inside the quotes**.
5. On GitHub, open `src/site.config.js` and click the pencil icon. Paste the link between the quotes on the `kitFormAction` line:
   ```js
   kitFormAction: 'https://app.kit.com/forms/1234567/subscriptions',
   ```
6. Click **Commit changes**. Once Vercel finishes updating, sign up on your own site with a second email address to test it. You should get Kit's confirmation email, and the address should show up under **Subscribers** in Kit.

Until this is filled in, the form tells visitors that it isn't connected yet, and nothing is sent.

---

## 3. Get paid through PayPal

The "Support the playbooks" section only shows up after you add a PayPal link.

1. In PayPal, set up a **PayPal.Me** link (paypal.com/paypalme). You can also make a **PayPal button or payment link** for a set price, for example a paid playbook or a setup service.
2. Open `src/site.config.js` and paste the link on the `link:` line under `paypal`:
   ```js
   link: 'https://paypal.me/yourname',
   ```
3. If you want, change the heading, text or button wording on the lines below it, for example "Hire me to set this up for you".
4. Commit. The money goes straight to your PayPal account. The site never sees or holds the payment.

---

## 4. Add a new playbook

1. Go into `src/content/playbooks/`, open any playbook file, and copy everything in it.
2. Make a new file named like `12-my-new-system.md` and paste.
3. Change the `number`, `category`, `title`, `teaser`, `date`, the `video` link and the `steps`. Then write the article under the second `---`.
4. Commit. The playbook with the highest number automatically becomes the "Latest issue".

Category must be one of these: Clipping, Websites, Automation, YouTube, Gaming, Outreach, Systems, Products.

To hide a playbook without deleting it, add `draft: true` near the top.

**The 11 playbooks in here are samples** written from your ventures. Rewrite or delete them before you share the site.

---

## 5. Your social links

In `src/site.config.js`, paste your YouTube, TikTok and Instagram profile links into the `socials` list. Links you leave empty stay hidden.
