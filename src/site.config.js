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

  // ── PAYMENTS (PayPal) ──────────────────────────────────────
  // Paste a PayPal payment link (paypal.me/yourname, or a PayPal
  // "Pay link" / "Buy button" link). Leave empty to hide the section.
  paypal: {
    link: '',
    heading: 'Support the playbooks',
    text: 'If a playbook helped you, you can chip in through PayPal. It keeps the free breakdowns coming.',
    button: 'Pay with PayPal',
  },
};
