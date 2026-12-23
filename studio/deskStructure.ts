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
                .child(S.documentTypeList('product').title('Todos los productos')),
              S.listItem()
                .title('Visibles en catálogo')
                .child(
                  S.documentList()
                    .title('Productos visibles')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && isActive == true'),
                ),
              S.listItem()
                .title('Ocultos')
                .child(
                  S.documentList()
                    .title('Productos ocultos')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && isActive == false'),
                ),
              S.divider(),
              S.listItem()
                .title('Sin fotografía')
                .child(
                  S.documentList()
                    .title('Pendientes de fotografía')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && !defined(image.asset)'),
                ),
              S.listItem()
                .title('Sin ficha técnica (PDF)')
                .child(
                  S.documentList()
                    .title('Pendientes de ficha técnica')
                    .apiVersion(API_VERSION)
                    .filter('_type == "product" && !defined(datasheet.asset)'),
                ),
            ]),
        ),
      S.listItem()
        .title('Categorías')
        .schemaType('category')
        .child(S.documentTypeList('category').title('Categorías')),
      S.listItem()
        .title('Portafolio de Obras (2026+)')
        .schemaType('projectWork')
        .child(S.documentTypeList('projectWork').title('Obras realizadas')),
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
