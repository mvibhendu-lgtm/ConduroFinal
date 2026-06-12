/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.SITE_URL || 'https://conduro.ai',
  generateRobotsTxt: true,
  sitemapSize: 7000,
}