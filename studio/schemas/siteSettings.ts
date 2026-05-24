import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'siteSettings',
  title: 'Site Settings',
  fields: [
    defineField({ name: 'siteTitle', type: 'string' }),
    defineField({ name: 'phone1', type: 'string', initialValue: '+44 020 3488 7473' }),
    defineField({ name: 'phone2', type: 'string', initialValue: '+44 7776 181483' }),
    defineField({ name: 'email', type: 'string', initialValue: 'info@sagerootsinternational.co.uk' }),
    defineField({ name: 'whatsappLink', type: 'url' }),
    defineField({ name: 'facebookUrl', type: 'url' }),
    defineField({ name: 'instagramUrl', type: 'url' }),
    defineField({ name: 'youtubeUrl', type: 'url' }),
    defineField({ name: 'linkedinUrl', type: 'url' }),
    defineField({ name: 'heroHeading', type: 'text', rows: 3 }),
    defineField({ name: 'heroSubtext', type: 'text', rows: 3 }),
    defineField({ name: 'heroBgImage', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'ctaHeading', type: 'string' }),
    defineField({ name: 'ctaSubtext', type: 'string' }),
    defineField({ name: 'officeAddress', type: 'text' }),
  ],
})

