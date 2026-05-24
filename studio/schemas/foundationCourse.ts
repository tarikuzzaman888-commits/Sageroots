import { defineField, defineType } from 'sanity'

export default defineType({
  type: 'document',
  name: 'foundationCourse',
  title: 'Foundation Courses',
  fields: [
    defineField({ name: 'title', type: 'string' }),
    defineField({ name: 'duration', type: 'string', description: "e.g. '1 Year'" }),
    defineField({ name: 'description', type: 'text' }),
    defineField({ name: 'partnerUniversities', type: 'array', of: [{ type: 'string' }] }),
    defineField({ name: 'order', type: 'number' }),
  ],
})

