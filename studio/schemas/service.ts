import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'service',
  title: 'Services',
  fields: [
    defineField({ name: 'title', type: 'string', validation: (Rule) => Rule.required() }),
    defineField({ name: 'slug', type: 'slug', options: { source: 'title' }, validation: (Rule) => Rule.required() }),
    defineField({ name: 'icon', type: 'string', description: "Tabler icon name e.g. 'ti-file-text'" }),
    defineField({ name: 'shortDescription', type: 'text', rows: 2 }),
    defineField({ name: 'fullDescription', type: 'array', of: [{ type: 'block' }] }),
    defineField({ name: 'features', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'order', type: 'number' }),
  ],
})

