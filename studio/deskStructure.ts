import type { StructureResolver } from 'sanity/structure';

const API_VERSION = '2025-02-19';

export const deskStructure: StructureResolver = (S) =>
  S.list()
    .title('Administración MPMS')
    .items([
      S.listItem()
        .title('Productos del Catálogo')
        .child(
          S.list()
            .title('Filtros de Productos')
            .items([
              S.listItem()
                .title('Todos los productos')
                .child(
                  S.documentTypeList('product')
                    .title('Todos los productos')
                    .apiVersion(API_VERSION)
                    .defaultOrdering([{ field: 'code', direction: 'asc' }]),
                ),
              S.listItem()
                .title('Por categoría')
                .child(
                  S.documentTypeList('category')
                    .title('Selecciona una categoría')
                    .apiVersion(API_VERSION)
                    .defaultOrdering([
                      { field: 'order', direction: 'asc' },
                      { field: 'name', direction: 'asc' },
                    ])
                    .child((categoryId) => {
                      const cleanCategoryId = categoryId.replace(/^drafts\./, '');
                      return S.documentList()
                        .title('Productos de la categoría')
                        .schemaType('product')
                        .apiVersion(API_VERSION)
                        .filter('_type == "product" && category._ref == $categoryId')
                        .params({ categoryId: cleanCategoryId })
                        .defaultOrdering([{ field: 'code', direction: 'asc' }])
                        .initialValueTemplates([
                          S.initialValueTemplateItem('product-by-category', {
                            categoryId: cleanCategoryId,
                          }),
                        ]);
                    }),
                ),
              S.listItem()
                .title('Visibles en catálogo')
                .child(
                  S.documentList()
                    .title('Productos visibles')
                    .schemaType('product')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && isActive == true')
                    .defaultOrdering([{ field: 'code', direction: 'asc' }]),
                ),
              S.listItem()
                .title('Ocultos')
                .child(
                  S.documentList()
                    .title('Productos ocultos')
                    .schemaType('product')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && isActive == false')
                    .defaultOrdering([{ field: 'code', direction: 'asc' }]),
                ),
              S.divider(),
              S.listItem()
                .title('Sin fotografía')
                .child(
                  S.documentList()
                    .title('Pendientes de fotografía')
                    .schemaType('product')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && !defined(image.asset)')
                    .defaultOrdering([{ field: 'code', direction: 'asc' }]),
                ),
              S.listItem()
                .title('Sin ficha técnica (PDF)')
                .child(
                  S.documentList()
                    .title('Pendientes de ficha técnica')
                    .schemaType('product')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && !defined(datasheet.asset)')
                    .defaultOrdering([{ field: 'code', direction: 'asc' }]),
                ),
            ]),
        ),
      S.listItem()
        .title('Categorías')
        .schemaType('category')
        .child(
          S.documentTypeList('category')
            .title('Categorías')
            .apiVersion(API_VERSION)
            .defaultOrdering([
              { field: 'order', direction: 'asc' },
              { field: 'name', direction: 'asc' },
            ]),
        ),
      S.listItem()
        .title('Portafolio de Obras (2025+)')
        .schemaType('projectWork')
        .child(S.documentTypeList('projectWork').title('Obras realizadas').apiVersion(API_VERSION)),
      S.divider(),
      S.listItem()
        .title('Configuración del Sitio')
        .id('siteSettings')
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('Configuración Global del Sitio'),
        ),
    ]);
