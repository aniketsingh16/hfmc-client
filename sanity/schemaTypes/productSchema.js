// import { defineField, defineType } from 'sanity'

// export const allProductsType  = defineType({
//   name: 'allProducts',
//   title: 'All Products',
//   type: 'document',
//   fields: [
//     defineField({
//       name: 'id',
//       title: 'Id',
//       type: 'string',
//     }),
//     defineField({
//       name: 'item',
//       title: 'Item',
//       type: 'string',
//     }),
//     defineField({
//       name: 'slug',
//       title: 'Slug',
//       type: 'slug',
//       options: {
//         source: 'name',
//         maxLength: 90,
//       },
//     }),
//     defineField({
//       name: 'company',
//       title: 'Company',
//       type: 'string',
//     }),
//     defineField({
//       name: 'imageurl',
//       title: 'imageURL',
//       type: 'image',
//       options: {
//         hotspot: true,
//       },
//     }),
//     defineField({
//       name: 'images',
//       title: 'Product Images',
//       type: 'array',
//       of: [{ type: 'image' }],
//     }),
//     defineField({
//       name: 'bulletDescription',
//       title: 'Bullets Description',
//       type: 'array',
//       of: [{ type: 'string' }],
//     }),
//     defineField({
//       name: 'description',
//       title: 'Description',
//       type: 'text',
//     }),
//     defineField({
//       name: 'category',
//       title: 'Product Category',
//       type: 'reference',
//       to: [{ type: 'category' }],
//     }),
//     defineField({
//       name: 'price',
//       title: 'Price',
//       type: 'number',
//     }),
//     defineField({
//       name: 'rating',
//       title: 'Rating',
//       type: 'number',
//     }),
//     defineField({
//       name: 'stock',
//       title: 'stock',
//       type: 'number',
//     }),
//     defineField({
//       name: 'instock',
//       title: 'Instock',
//       type: 'boolean',
//     }),
//     defineField({
//       name: 'featured',
//       title: 'Featured',
//       type: 'boolean',
//     }),
//   ],
// })

import { defineField, defineType } from 'sanity'

export const allProductsType = defineType({
  name: 'allProducts',
  title: 'All Products',
  type: 'document',
  fields: [
    defineField({
      name: 'id',
      title: 'Id',
      type: 'string',
    }),
    defineField({
      name: 'item',
      title: 'Item',
      type: 'string',
    }),
    defineField({
      name: 'slug',
      title: 'Slug',
      type: 'slug',
      options: {
        source: 'name',
        maxLength: 90,
      },
    }),
    defineField({
      name: 'company',
      title: 'Company',
      type: 'string',
    }),
    defineField({
      name: 'imageurl',
      title: 'imageURL',
      type: 'image',
      options: {
        hotspot: true,
      },
    }),
    defineField({
      name: 'images',
      title: 'Product Images',
      type: 'array',
      of: [{ type: 'image' }],
    }),
    defineField({
      name: 'bulletDescription',
      title: 'Bullets Description',
      type: 'array',
      of: [{ type: 'string' }],
    }),
    defineField({
      name: 'description',
      title: 'Description',
      type: 'text',
    }),
    defineField({
      name: 'category',
      title: 'Product Category',
      type: 'reference',
      to: [{ type: 'category' }],
    }),
    defineField({
      name: 'price',
      title: 'Price',
      type: 'number',
    }),
    defineField({
      name: 'rating',
      title: 'Rating',
      type: 'number',
    }),
    defineField({
      name: 'stock',
      title: 'stock',
      type: 'number',
    }),
    defineField({
      name: 'instock',
      title: 'Instock',
      type: 'boolean',
    }),
    defineField({
      name: 'featured',
      title: 'Featured',
      type: 'boolean',
    }),
    defineField({
      name: 'additionalInformation',
      title: 'Additional Information',
      description: 'Flat facts like Brand, GTIN, SKU',
      type: 'array',
      of: [
        defineField({
          name: 'infoItem',
          title: 'Info Item',
          type: 'object',
          fields: [
            defineField({
              name: 'label',
              title: 'Label',
              type: 'string',
            }),
            defineField({
              name: 'value',
              title: 'Value',
              type: 'string',
            }),
          ],
          preview: {
            select: { title: 'label', subtitle: 'value' },
          },
        }),
      ],
    }),
  ],
})