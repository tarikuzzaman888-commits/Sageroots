import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'testimonial',
  title: 'Testimonials',
  fields: [
    defineField({ name: 'studentName', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'initials', type: 'string', validation: (Rule) => Rule.max(2) }),
    defineField({ name: 'university', type: 'string' }),
    defineField({ name: 'country', type: 'string' }),
    defineField({ name: 'quote', type: 'text', validation: (Rule) => Rule.required() }),
    defineField({ name: 'rating', type: 'number', initialValue: 5, validation: (Rule) => Rule.min(1).max(5) }),
    defineField({ name: 'featured', type: 'boolean', initialValue: false }),
    defineField({ name: 'order', type: 'number' }),
  ],
})

