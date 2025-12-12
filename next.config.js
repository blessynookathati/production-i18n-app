/** @type {import('next').NextConfig} */
module.exports = {
  i18n: {
    locales: ['en','es','ar','ja'],
    defaultLocale: 'en',
    localeDetection: false
  },
  reactStrictMode: true,
}
module.exports = { turbopack: { root: __dirname } }
