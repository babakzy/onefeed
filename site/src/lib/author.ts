import { assetUrl } from './assets'

export const author = {
  name: 'Babak Sadeghzadeh',
  shortName: 'Babak',
  handle: 'babakzy',
  role: 'Independent software engineer and builder',
  bio: 'I build products and sometimes lead small teams. OneFeed is an open-source local interface for work that still needs a person.',
  site: 'https://babakzy.com',
  siteLabel: 'babakzy.com',
  email: 'hello@babakzy.com',
  github: 'https://github.com/babakzy',
  linkedin: 'https://www.linkedin.com/in/babakzy/',
  photo: assetUrl('/images/babak-profile.jpg'),
  logo: assetUrl('/logos/babakzy.svg'),
} as const

export const repo = {
  github: 'https://github.com/babakzy/onefeed',
  license: 'https://github.com/babakzy/onefeed/blob/main/LICENSE',
} as const
