import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/admin', '/profesori', '/scoli', '/grupe', '/cursanti', '/cursuri', '/abonamente', '/autodidact', '/cereri', '/feedback', '/invata', '/parinte', '/api/'],
      },
    ],
    sitemap: 'https://codemakerclub.ro/sitemap.xml',
  }
}
