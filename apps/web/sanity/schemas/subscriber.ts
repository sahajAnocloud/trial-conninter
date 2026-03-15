import { defineField, defineType } from 'sanity'

export default defineType({
    name: 'subscriber',
    title: 'Newsletter Subscriber',
    type: 'document',
    fields: [
        defineField({
            name: 'email',
            title: 'Email Address',
            type: 'string',
            validation: (Rule) => Rule.required().email(),
        }),
        defineField({
            name: 'subscribedAt',
            title: 'Subscribed At',
            type: 'datetime',
        }),
    ],
    preview: {
        select: {
            title: 'email',
            subtitle: 'subscribedAt',
        },
        prepare({ title, subtitle }) {
            return {
                title,
                subtitle: subtitle
                    ? new Date(subtitle).toLocaleDateString('en-US', {
                          year: 'numeric',
                          month: 'short',
                          day: 'numeric',
                      })
                    : 'Unknown date',
            };
        },
    },
})
