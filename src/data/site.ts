// Business details used across the site. Edit here, not in components.
// Footer legal line only renders once companyName and abn are filled in.
export const site = {
  name: 'Phase Health',
  shortName: 'Phase',
  tagline: 'Physio, Performance, Recovery & Pilates',
  description:
    'Physiotherapy, performance coaching, recovery and clinical reformer Pilates from one multidisciplinary team at GATHR, 309 George St, Sydney CBD. Book online.',
  // TODO: confirm. The Webflow site had "brad@phaseheath.com" (missing the "l").
  email: 'brad@phasehealth.com',
  phone: '', // e.g. '+61 2 0000 0000'
  instagram: 'https://www.instagram.com/theaustralianphysio/',
  legal: {
    companyName: '', // e.g. 'Phase Health Pty Ltd'
    abn: '', // e.g. '12 345 678 901'
    registration: 'All physiotherapists are registered with AHPRA.',
  },
};
