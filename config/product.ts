export interface FilterOption {
  label: string
  value: string
}

export interface FilterGroup {
  id: "category" | "price" | "designer"
  name: string
  options: FilterOption[]
}

export const filteroptions: FilterGroup[] = [
  {
    id: "category",
    name: "Product Type",
    options: [
      { label: "Chairs", value: "chairs" },
      { label: "Tables", value: "tables" },
      { label: "Sofas", value: "sofas" },
      { label: "Ceramics", value: "ceramics" },
      { label: "Plant pots", value: "plant-pots" },
      { label: "Light fittings", value: "light-fittings" },
      { label: "Crockery", value: "crockery" },
      { label: "Tableware", value: "tableware" },
      { label: "Cutlery", value: "cutlery" },
      { label: "Homeware", value: "homeware" },
    ],
  },
  {
    id: "price",
    name: "Price",
    options: [
      { label: "£0 - £100", value: "0-100" },
      { label: "£101 - £250", value: "101-250" },
      { label: "£250+", value: "250+" },
    ],
  },
  {
    id: "designer",
    name: "Designer",
    options: [
      { label: "Robert Smith", value: "robert-smith" },
      { label: "Liam Gallagher", value: "liam-gallagher" },
      { label: "Clara Lindqvist", value: "clara-lindqvist" },
      { label: "Thom Yorke", value: "thom-yorke" },
      { label: "Soren Lindholm", value: "soren-lindholm" },
    ],
  },
]

export const sortOptions = [
  { name: "Newest", value: "date" },
  { name: "Popular", value: "popular" },
  { name: "Price: Low to High", value: "asc" },
  { name: "Price: High to Low", value: "dsc" },
] as const

export type SortValue = (typeof sortOptions)[number]["value"]
