import type { Block } from 'payload'
import { linkField } from '../fields/link'

export const CallToAction: Block = {
  slug: 'cta',
  labels: {
    singular: 'Call to Action',
    plural: 'Calls to Action',
  },
  fields: [
    {
      name: 'richText',
      type: 'richText',
      label: 'Content',
    },
    {
      name: 'links',
      type: 'array',
      maxRows: 2,
      fields: [linkField()],
    },
  ],
}
