// Marcas que distribuye Bio Clean y el sitio oficial donde se consulta su catálogo.
const logo = (n: number) => '/images/products/111-' + n + '.webp'
export const distributedBrands = [
  { name: 'Greymoon', image: logo(10), url: 'https://greymoon.com.mx/soluciones-de-higiene' },
  { name: 'Sablón', image: logo(1), url: 'https://www.sablon.com.mx/catalogos/' },
  { name: 'Oval', image: logo(2), url: 'https://ovalmexico.com/tienda/' },
  {
    name: 'Diversey',
    image: logo(3),
    url: 'https://www.solenis.com/es-mx/products-and-services/commercial-cleaning/',
  },
  { name: 'PSF Pro', image: logo(4), url: 'https://psfpro.com/catalogo' },
  { name: 'Truper', image: logo(5), url: 'https://www.truper.com/CatVigente/' },
  { name: 'Unimat', image: logo(6), url: 'https://unimatmexico.com.mx/tienda/' },
  { name: 'Purell y Gojo', image: logo(7), url: 'https://www.gojo.com/es-mx/home' },
  { name: 'Kimberly-Clark Professional', image: logo(8), url: 'https://www.kcprofessional.com.mx/' },
  { name: 'Polpusa', image: logo(9), url: 'https://polpusa.com/' },
]
