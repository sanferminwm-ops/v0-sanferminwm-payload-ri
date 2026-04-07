import type { GlobalConfig } from 'payload'

export const Settings: GlobalConfig = {
  slug: 'settings',
  access: {
    read: () => true,
  },
  fields: [
    {
      name: 'siteName',
      type: 'text',
      required: true,
      defaultValue: 'My Website',
    },
    {
      name: 'siteDescription',
      type: 'textarea',
    },
    {
      name: 'defaultSeo',
      type: 'group',
      fields: [
        {
          name: 'title',
          type: 'text',
          label: 'Default Meta Title',
        },
        {
          name: 'description',
          type: 'textarea',
          label: 'Default Meta Description',
        },
        {
          name: 'image',
          type: 'upload',
          relationTo: 'media',
          label: 'Default OG Image',
        },
      ],
    },
    {
      name: 'underConstruction',
      type: 'checkbox',
      label: 'Show Under Construction Page',
      defaultValue: true,
      admin: {
        description: 'When enabled, visitors will see the "Under Construction" page instead of the main site.',
      },
    },
  ],
}
