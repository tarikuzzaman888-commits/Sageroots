import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'scholarship',
  title: 'Scholarships',
  fields: [
    defineField({ name: 'universityName', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'amount', type: 'string', description: "e.g. '£6,500'" }),
    defineField({ name: 'level', type: 'string', description: "e.g. 'UG & PG'" }),
    defineField({ name: 'eligibility', type: 'string', description: "e.g. 'All nationals'" }),
    defineField({ name: 'description', type: 'text' }),
    defineField({ name: 'featured', type: 'boolean' }),
    defineField({ name: 'order', type: 'number' }),
  ],
})

