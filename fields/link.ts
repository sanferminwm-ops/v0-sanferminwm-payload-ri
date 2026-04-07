import type { Field } from 'payload'

type LinkType = (options?: { overrides?: Partial<Field> }) => Field

export const linkField: LinkType = ({ overrides = {} } = {}) => {
  const linkResult: Field = {
    name: 'link',
    type: 'group',
    fields: [
      {
        name: 'type',
        type: 'radio',
        defaultValue: 'reference',
        options: [
          { label: 'Internal Link', value: 'reference' },
          { label: 'Custom URL', value: 'custom' },
        ],
        admin: {
          layout: 'horizontal',
        },
      },
      {
        name: 'reference',
        type: 'relationship',
        relationTo: ['pages', 'posts'],
        required: true,
        admin: {
          condition: (_, siblingData) => siblingData?.type === 'reference',
        },
      },
      {
        name: 'url',
        type: 'text',
        required: true,
        admin: {
          condition: (_, siblingData) => siblingData?.type === 'custom',
        },
      },
      {
        name: 'label',
        type: 'text',
        required: true,
      },
      {
        name: 'newTab',
        type: 'checkbox',
        label: 'Open in new tab',
      },
      {
        name: 'appearance',
        type: 'select',
        defaultValue: 'default',
        options: [
          { label: 'Default', value: 'default' },
          { label: 'Primary Button', value: 'primary' },
          { label: 'Secondary Button', value: 'secondary' },
        ],
      },
    ],
    ...overrides,
  }

  return linkResult
}
