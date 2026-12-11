// Official social profiles. Add the approved URL to show an icon; entries
// without a URL are hidden (the brief forbids placeholder links).
export const SOCIAL_LINKS = [
  {
    id: 'instagram',
    label: 'Instagram',
    handle: '@zeitgeist_2k26',
    href: 'https://www.instagram.com/zeitgeist_2k26/',
  },
  { id: 'youtube', label: 'YouTube', href: '' },
  { id: 'linkedin', label: 'LinkedIn', href: '' },
  { id: 'x', label: 'X (Twitter)', href: '' },
].filter((link) => link.href)
