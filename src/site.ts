// Everything that changes between the preview and the live site is read here.
const env = process.env;
const isLive = env.VERCEL_ENV === 'production';

export const links = {
  youtube: 'https://www.youtube.com/@Anurag_Tewari',
  linkedin: 'https://www.linkedin.com/in/anuragtiwari16',
  instagram: 'https://www.instagram.com/anuragtewari16/',
  email: 'tewariventures@outlook.com',
};

// The form address from the newsletter service. Until it is set, the live site
// shows no sign-up form, so nobody can type an email address into nothing.
export const newsletterAction = env.NEWSLETTER_FORM_URL ?? '';
export const showNewsletter = Boolean(newsletterAction) || !isLive;

// Set IMPRESSUM_NAME and IMPRESSUM_ADDRESS (lines separated by |) in Vercel.
export const impressum = {
  name: env.IMPRESSUM_NAME ?? '',
  address: (env.IMPRESSUM_ADDRESS ?? '').split('|').map((l) => l.trim()).filter(Boolean),
  phone: env.IMPRESSUM_PHONE ?? '',
};

if (isLive && (!impressum.name || impressum.address.length === 0)) {
  throw new Error('The Impressum has no name or address. Set IMPRESSUM_NAME and IMPRESSUM_ADDRESS in Vercel before going live.');
}
