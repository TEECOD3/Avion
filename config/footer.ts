import { icons } from "@/components/custom-icons/Index"

export const footerSocialsLinks = [
  {
    icon: icons.twitter,
    value: "/",
  },
  {
    icon: icons.facebook,
    value: "/",
  },
  { icon: icons.instagram, value: "/" },
  { icon: icons.skype, value: "/" },
  { icon: icons.pintrest, value: "/" },
]

export const menuLinks = [
  {
    label: "new arrivals",
    link: "/product-listing?sort=date",
  },
  {
    label: "best sellers",
    link: "/product-listing?sort=popular",
  },
  {
    label: "recently viewed",
    link: "/product-listing",
  },
  {
    label: "all products",
    link: "/product-listing",
  },
]

export const category = [
  {
    label: "crockery",
    value: "crockery",
    link: "/product-listing?category=crockery",
  },
  {
    label: "tables",
    value: "tables",
    link: "/product-listing?category=tables",
  },
  {
    label: "homeware",
    value: "homeware",
    link: "/product-listing?category=homeware",
  },
  {
    label: "plant pots",
    value: "plant-pots",
    link: "/product-listing?category=plant-pots",
  },
  {
    label: "chairs",
    value: "chairs",
    link: "/product-listing?category=chairs",
  },
]

export const ourcompany = [
  {
    label: "About us",
    link: "/",
  },
  {
    label: "Contact us",
    link: "/profile/inbox",
  },
  {
    label: "privacy",
    link: "/",
  },
  {
    label: "Returns policy",
    link: "/",
  },
]
