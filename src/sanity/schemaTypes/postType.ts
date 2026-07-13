import { DocumentTextIcon } from "@sanity/icons";
import { defineArrayMember, defineField, defineType } from "sanity";

export const postType = defineType({
  name: "post",
  title: "Post",
  type: "document",
  icon: DocumentTextIcon,
  fields: [
    defineField({
      name: "id",
      title: "ID",
      type: "number",
      validation: (Rule) => Rule.required(),
      description: "Unique identifier for the post",
    }),
    defineField({
      name: "title",
      type: "string",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "slug",
      type: "slug",
      options: {
        source: "title",
        maxLength: 96,
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "author",
      type: "reference",
      to: { type: "author" },
    }),
    defineField({
      name: "mainImage",
      type: "image",
      options: {
        hotspot: true,
      },
      fields: [
        defineField({
          name: "alt",
          type: "string",
          title: "Alternative text",
          description: "Describe the image for accessibility",
        }),
      ],
    }),
    defineField({
      name: "desc",
      title: "Description",
      type: "text",
      description: "Short excerpt or description for the post",
    }),
    defineField({
      name: "category",
      title: "Category",
      type: "reference",
      to: { type: "category" },
    }),
    defineField({
      name: "readTime",
      title: "Read Time",
      type: "string",
      description: 'Estimated reading time, e.g., "4 mins"',
    }),
    defineField({
      name: "publishedAt",
      type: "datetime",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "contentSections",
      title: "Content Sections",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          name: "paragraph",
          title: "Paragraph",
          fields: [
            defineField({ name: "text", type: "text" }),
            defineField({
              name: "highlight",
              type: "boolean",
              description: "Mark text as highlighted",
            }),
          ],
        }),
        defineArrayMember({
          type: "object",
          name: "h2",
          title: "Heading H2",
          fields: [defineField({ name: "text", type: "string" })],
        }),
        defineArrayMember({
          type: "object",
          name: "list",
          title: "List",
          fields: [
            defineField({
              name: "items",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
        defineArrayMember({
          type: "object",
          name: "highlightBlock",
          title: "Highlight Block",
          fields: [
            defineField({
              name: "parts",
              type: "array",
              of: [
                defineArrayMember({
                  type: "object",
                  name: "textPart",
                  fields: [
                    defineField({ name: "text", type: "string" }),
                    defineField({ name: "highlight", type: "boolean" }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    }),
    defineField({
      name: "tableOfContents",
      title: "Table of Contents",
      type: "array",
      of: [{ type: "string" }],
      description: "List of headings for the table of contents",
    }),
  ],
  preview: {
    select: {
      title: "title",
      author: "author.name",
      media: "mainImage",
    },
    prepare(selection) {
      const { author } = selection;
      return { ...selection, subtitle: author && `by ${author}` };
    },
  },
});
