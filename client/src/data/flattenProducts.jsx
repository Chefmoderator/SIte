export const flattenProducts = (catalog) => {
  const result = [];

  for (const category in catalog) {
    const subcategories = catalog[category];
    for (const subcategory in subcategories) {
      const countries = subcategories[subcategory];
      for (const country in countries) {
        const products = countries[country];
        products.forEach(product => {
          const {
            id,
            name,
            description,
            price,
            grop,
            season,
            weight,
            packaging
          } = product;

          result.push({
            id,
            name,
            description,
            price,
            weight,
            season,
            packaging,
            grop,
            category,
            subcategory,
            country
          });
        });
      }
    }
  }

  return result;
};
