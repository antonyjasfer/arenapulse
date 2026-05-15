export const metadataDefaults = {
  title: 'ArenaPulse | Premium Sports Media',
  description: 'The ultimate sports media platform for real-time scores, news, and team insights.',
  siteName: 'ArenaPulse',
  url: 'https://arenapulse.com',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://arenapulse.com',
    title: 'ArenaPulse | Premium Sports Media',
    description: 'High-performance sports media experience for elite fans.',
    siteName: 'ArenaPulse',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'ArenaPulse Preview',
      },
    ],
  },
  twitter: {
    handle: '@arenapulse',
    site: '@arenapulse',
    cardType: 'summary_large_image',
  },
};

export function constructMetadata({
  title = metadataDefaults.title,
  description = metadataDefaults.description,
  image = '/og-image.jpg',
  noIndex = false,
}: {
  title?: string;
  description?: string;
  image?: string;
  noIndex?: boolean;
} = {}) {
  return {
    title,
    description,
    openGraph: {
      title,
      description,
      images: [{ url: image }],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [image],
    },
    ...(noIndex && {
      robots: {
        index: false,
        follow: false,
      },
    }),
  };
}
