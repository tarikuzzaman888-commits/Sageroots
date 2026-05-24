import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'teamMember',
  title: 'Team Members',
  fields: [
    defineField({ name: 'name', type: 'string' }),
    defineField({ name: 'initials', type: 'string', validation: (Rule) => Rule.max(2) }),
    defineField({ name: 'role', type: 'string' }),
    defineField({ name: 'photo', type: 'image', options: { hotspot: true } }),
    defineField({ name: 'bio', type: 'text' }),
    defineField({ name: 'order', type: 'number' }),
  ],
})
