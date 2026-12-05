// ─────────────────────────────────────────────────────────────
//  SITE SETTINGS — the only file you need to edit to set things up.
//  Change the text between the quotes, save, and redeploy.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: 'Ken Wallace Ventures',
  tagline:
    'Short-form clipping, concept websites for local businesses, and the systems behind them. Based in Fort Worth, Texas.',
  email: 'kenwallace.ventures@gmail.com',

  // Your social profile links. Leave a link empty ('') to hide it.
  socials: [
    { label: 'YouTube', url: '' },
    { label: 'TikTok', url: '' },
    { label: 'Instagram', url: '' },
  ],

  // ── EMAIL SIGNUP (Kit) ─────────────────────────────────────
  // Paste the "action" link from your Kit form's HTML embed code.
  // It looks like: https://app.kit.com/forms/1234567/subscriptions
  // Until this is filled in, the signup form says it isn't connected yet.
  kitFormAction: 'https://app.kit.com/forms/10289512/subscriptions',

  // ── SERVICES + PAYMENTS (PayPal) ───────────────────────────
  // Each service shows as a card on the site. Paste its PayPal link on the
  // "paypal" line. Until a link is there, the button says "Email me to book".
  servicesHeading: 'Work with me',
  servicesText: 'Want this done for you? Pick a service and pay securely through PayPal.',
  services: [
    {
      name: 'Short-form clips',
      price: '$150',
      priceNote: 'for 10 clips',
      text: 'I turn your long videos into 10 vertical Shorts, ready to post on YouTube, TikTok and Instagram.',
      paypal: 'https://www.paypal.com/ncp/payment/5BSHJW283NL8A', // PayPal payment link for $150
    },
    {
      name: 'Website for your business',
      price: '$500',
      priceNote: 'to start, then $50/month',
      text: 'I build a website for your local business and keep it running for you every month.',
      paypal: 'https://www.paypal.com/webapps/billing/plans/subscribe?plan_id=P-422778862Y302504CNMKIGBY', // PayPal subscription ($500 setup fee + $50/month)
    },
  ],
};
