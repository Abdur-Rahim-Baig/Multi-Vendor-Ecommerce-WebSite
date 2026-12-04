import { useQueryStates, parseAsString, parseAsArrayOf, parseAsStringLiteral } from "nuqs";

export const sortValues = ["curated", "trending", "new_and_hot"] as const;

const params = {
  search: parseAsString
    .withOptions({
      clearOnDefault: true,
    }).withDefault(""),
  sort: parseAsStringLiteral(sortValues).withDefault("curated"),
    minPrice: parseAsString
    .withOptions({
      clearOnDefault: true,
    })
    .withDefault(""),
    maxPrice: parseAsString
    .withOptions({
      clearOnDefault: true,
    })
    .withDefault(""),
    tags: parseAsArrayOf(parseAsString)
    .withOptions({
      clearOnDefault: true,
    })
    .withDefault([]),
};

export const useProductFilters = () => {
  return useQueryStates(params);
};
