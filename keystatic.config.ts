import { config, fields, collection } from '@keystatic/core';

export default config({
  storage: import.meta.env.DEV
    ? { kind: 'local' }
    : {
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