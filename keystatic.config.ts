import { config, fields, collection } from '@keystatic/core';

export default config({
    storage: {
        kind: 'github',
        repo: 'ashimah-droid/nexlaw-keystatic-demo',
    },
    collections: {
        posts: collection({
            label: 'Blog & Legal Updates',
            slugField: 'title',
            path: 'src/content/posts/*',
            format: { contentField: 'content' },
            schema: {
                title: fields.slug({ name: { label: 'Title' } }),
                summary: fields.text({
                    label: 'Summary',
                    multiline: true,
                }),
                metaTitle: fields.text({
                    label: 'Meta Title',
                    description: 'Tajuk di Google (ideal 50-60 aksara)',
                }),
                metaDescription: fields.text({
                    label: 'Meta Description',
                    description: 'Ringkasan di Google (ideal 140-160 aksara)',
                    multiline: true,
                }),
                ogImage: fields.text({
                    label: 'Social Share Image URL',
                    description: 'Pilihan. URL imej untuk LinkedIn / WhatsApp preview',
                }),
                status: fields.select({
                    label: 'Review Status',
                    options: [
                        { label: 'Draft', value: 'draft' },
                        { label: 'In Legal Review', value: 'review' },
                        { label: 'Published', value: 'published' },
                    ],
                    defaultValue: 'published',
                }),
                content: fields.markdoc({
                    label: 'Content',
                }),
            },
        }),
    },
});