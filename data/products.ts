import { SortValue } from "@/config/product"

export type ProductCategory =
  | "chairs"
  | "tables"
  | "sofas"
  | "ceramics"
  | "plant-pots"
  | "light-fittings"
  | "crockery"
  | "tableware"
  | "cutlery"
  | "homeware"

export type ProductDesigner =
  | "robert-smith"
  | "liam-gallagher"
  | "clara-lindqvist"
  | "thom-yorke"
  | "soren-lindholm"

export interface Product {
  id: string
  name: string
  price: number
  category: ProductCategory
  categoryLabel: string
  designer: ProductDesigner
  designerName: string
  image: string
  description: string
  features: string[]
  dimensions: {
    height: string
    width: string
    depth: string
  }
  createdAt: string
  popularity: number
  isNew?: boolean
  isPopular?: boolean
}

export const PRODUCTS: Product[] = [
  // ===================== CHAIRS (5) =====================
  {
    id: "the-dandy-chair",
    name: "The Dandy Chair",
    price: 250,
    category: "chairs",
    categoryLabel: "Chairs",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/Photo.png",
    description:
      "A timeless Scandinavian silhouette crafted with solid European beech legs and a contoured matte shell with soft lambskin cushion.",
    features: [
      "Solid sustainably sourced beech wood legs",
      "Ergonomic matte contoured seat shell",
      "Hand-finished upholstery pad for lasting comfort",
    ],
    dimensions: { height: "84cm", width: "52cm", depth: "54cm" },
    createdAt: "2026-11-18",
    popularity: 99,
    isNew: true,
    isPopular: true,
  },
  {
    id: "oslo-boucle-lounge-chair",
    name: "Oslo Bouclé Lounge Chair",
    price: 420,
    category: "chairs",
    categoryLabel: "Chairs",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/10013.webp",
    description:
      "Low-slung architectural lounge chair wrapped in tactile ivory bouclé wool, offering sink-in softness with clean Nordic proportions.",
    features: [
      "Heavyweight Belgian ivory bouclé fabric",
      "Kiln-dried solid ash internal frame",
      "Deep low-profile seat engineered for lounging",
    ],
    dimensions: { height: "76cm", width: "84cm", depth: "88cm" },
    createdAt: "2026-11-12",
    popularity: 96,
    isPopular: true,
  },
  {
    id: "belgravia-tufted-chair",
    name: "Belgravia Tufted Accent Chair",
    price: 340,
    category: "chairs",
    categoryLabel: "Chairs",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/10026.jpg",
    description:
      "Hand-tufted cream velvet occasional chair set on turned whitewashed timber legs, pairing heritage tailoring with airy minimalism.",
    features: [
      "Deep diamond button-tufted backrest",
      "Turned solid hardwood legs in matte chalk",
      "Stain-resistant performance velvet weave",
    ],
    dimensions: { height: "86cm", width: "68cm", depth: "70cm" },
    createdAt: "2026-10-28",
    popularity: 85,
  },
  {
    id: "nordic-wing-lounge-chair",
    name: "Nordic Wingback Chair",
    price: 310,
    category: "chairs",
    categoryLabel: "Chairs",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/10039.jpg",
    description:
      "Sculptural winged lounge chair upholstered in heathered dove-grey linen with splayed solid oak legs and lumbar pillow.",
    features: [
      "Removable matching lumbar cushion",
      "Splayed natural white oak base",
      "Breathable woven flax-linen upholstery",
    ],
    dimensions: { height: "94cm", width: "78cm", depth: "76cm" },
    createdAt: "2026-10-15",
    popularity: 89,
  },
  {
    id: "atelier-wire-armchair",
    name: "Atelier Steel Wire Armchair",
    price: 195,
    category: "chairs",
    categoryLabel: "Chairs",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/ProducImage.png",
    description:
      "Lightweight architectural dining armchair formed from powder-coated matte black steel slats, suited for indoor studios or covered terraces.",
    features: [
      "Weather-sealed matte black powder coat",
      "Stackable lightweight tubular steel frame",
      "Protective floor glides included",
    ],
    dimensions: { height: "80cm", width: "56cm", depth: "55cm" },
    createdAt: "2026-09-22",
    popularity: 81,
  },

  // ===================== CERAMICS (5) =====================
  {
    id: "rustic-vase-set",
    name: "Rustic Vase Set",
    price: 155,
    category: "ceramics",
    categoryLabel: "Ceramics",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/pots.png",
    description:
      "A trio of wheel-thrown unglazed stoneware vessels shaped by hand in our South London studio, celebrating organic imperfections and raw clay warmth.",
    features: [
      "Set of 3 complementary hand-thrown silhouettes",
      "Watertight interior clear glaze for fresh stems",
      "Matte raw buff stoneware exterior",
    ],
    dimensions: { height: "28cm", width: "22cm", depth: "22cm" },
    createdAt: "2026-11-19",
    popularity: 98,
    isNew: true,
    isPopular: true,
  },
  {
    id: "the-silky-vase",
    name: "The Silky Vase",
    price: 125,
    category: "ceramics",
    categoryLabel: "Ceramics",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/Parent2.png",
    description:
      "A slender bottle-necked ceramic vase finished in a tri-tone ash and mist reactive glaze that catches soft morning light.",
    features: [
      "High-fired stoneware at 1260°C",
      "Unique drip-effect ash-grey mineral glaze",
      "Individually stamped by the potter",
    ],
    dimensions: { height: "34cm", width: "13cm", depth: "13cm" },
    createdAt: "2026-11-17",
    popularity: 95,
    isNew: true,
  },
  {
    id: "cobalt-fluted-stoneware-vase",
    name: "Cobalt Fluted Stoneware Vase",
    price: 92,
    category: "ceramics",
    categoryLabel: "Ceramics",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/products/glazed-ceramic-vase.jpg",
    description:
      "Tall vertically ribbed ceramic vase dipped in a serene slate-cobalt and warm ivory reactive glaze, ideal for dried botanicals or tall branches.",
    features: [
      "Hand-carved vertical fluting",
      "Two-tone mineral reactive glaze",
      "Weighted base for tall floral arrangements",
    ],
    dimensions: { height: "36cm", width: "16cm", depth: "16cm" },
    createdAt: "2026-11-15",
    popularity: 93,
    isNew: true,
  },
  {
    id: "graystone-ceramic-vase",
    name: "Graystone Ceramic Vase",
    price: 85,
    category: "ceramics",
    categoryLabel: "Ceramics",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/Parent2.png",
    description:
      "A timeless narrow-neck ceramic vase with a subtle tri-color grey mineral glaze, handcrafted in small seasonal batches.",
    features: [
      "Hand-glazed tri-color grey finish",
      "Suitable for fresh or dried florals",
      "Protective cork pads on underside",
    ],
    dimensions: { height: "26cm", width: "12cm", depth: "12cm" },
    createdAt: "2026-10-08",
    popularity: 88,
  },
  {
    id: "kyoto-ribbed-vessel",
    name: "Kyoto Ribbed Ceramic Vessel",
    price: 78,
    category: "ceramics",
    categoryLabel: "Ceramics",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/products/glazed-ceramic-vase.jpg",
    description:
      "Sculptural stoneware vessel inspired by Japanese wabi-sabi forms, pairing fine tactile ridges with a satin chalk-and-indigo glaze.",
    features: [
      "Wheel-thrown speckled clay body",
      "Satin waterproof glaze inside and out",
      "Pairs seamlessly with minimalist shelving",
    ],
    dimensions: { height: "24cm", width: "15cm", depth: "15cm" },
    createdAt: "2026-09-30",
    popularity: 79,
  },

  // ===================== TABLES (5) =====================
  {
    id: "aarhus-oak-dining-table",
    name: "Aarhus Solid Oak Dining Table",
    price: 890,
    category: "tables",
    categoryLabel: "Tables",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/products/oak-dining-table.jpg",
    description:
      "Generous six-seater dining table crafted from FSC-certified European white oak with gently chamfered edges and tapered cylindrical legs.",
    features: [
      "100% solid FSC-certified European white oak",
      "Natural matte hardwax oil finish",
      "Seats 6 to 8 guests comfortably",
    ],
    dimensions: { height: "75cm", width: "200cm", depth: "95cm" },
    createdAt: "2026-11-16",
    popularity: 97,
    isPopular: true,
  },
  {
    id: "travertine-walnut-coffee-table",
    name: "Honed Travertine Coffee Table",
    price: 540,
    category: "tables",
    categoryLabel: "Tables",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/products/marble-coffee-table.jpg",
    description:
      "Architectural low coffee table combining a solid honed Italian travertine slab with warm sculpted walnut plinth supports.",
    features: [
      "Genuine honed Italian travertine top",
      "Solid oiled American walnut base",
      "Protective matte stone sealer applied",
    ],
    dimensions: { height: "36cm", width: "120cm", depth: "65cm" },
    createdAt: "2026-11-10",
    popularity: 94,
    isPopular: true,
  },
  {
    id: "malmo-round-bistro-table",
    name: "Malmö Round Dining Table",
    price: 460,
    category: "tables",
    categoryLabel: "Tables",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/10001.webp",
    description:
      "Compact round four-seater table in satin mist-grey lacquered ash, tailored for bright apartment kitchens and breakfast nooks.",
    features: [
      "Scratch-resistant satin mineral lacquer",
      "Solid ash angled legs for generous legroom",
      "Easy 10-minute single-tool assembly",
    ],
    dimensions: { height: "74cm", width: "115cm", depth: "115cm" },
    createdAt: "2026-10-19",
    popularity: 84,
  },
  {
    id: "monolith-arch-console-table",
    name: "Monolith Sculpted Console Table",
    price: 680,
    category: "tables",
    categoryLabel: "Tables",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/HeroImage.webp",
    description:
      "Statement hallway console featuring geometric cut-out arches in hand-troweled mineral plaster over a reinforced timber core.",
    features: [
      "Hand-applied micro-cement plaster finish",
      "Architectural open-arch geometric base",
      "Includes concealed wall-anchoring kit",
    ],
    dimensions: { height: "80cm", width: "150cm", depth: "40cm" },
    createdAt: "2026-10-03",
    popularity: 90,
  },
  {
    id: "kobe-oak-side-table",
    name: "Kobe Minimalist Side Table",
    price: 210,
    category: "tables",
    categoryLabel: "Tables",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/products/oak-dining-table.jpg",
    description:
      "Refined bedside or sofa-side table in brushed natural oak with subtle mortise-and-tenon joinery and a softly beveled top.",
    features: [
      "Traditional mortise-and-tenon joinery",
      "Compact footprint for versatile placement",
      "Matte protective water-repellent finish",
    ],
    dimensions: { height: "52cm", width: "48cm", depth: "48cm" },
    createdAt: "2026-09-14",
    popularity: 77,
  },

  // ===================== SOFAS (5) =====================
  {
    id: "the-poplar-suede-sofa",
    name: "The Poplar Linen Sofa",
    price: 980,
    category: "sofas",
    categoryLabel: "Sofas",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/products/linen-sofa.jpg",
    description:
      "Our signature three-seater sofa tailored in breathable oatmeal Belgian linen with feather-wrapped cushions and slim solid oak legs.",
    features: [
      "100% heavyweight Belgian oatmeal linen",
      "Responsibly sourced duck feather & foam fill",
      "Removable dry-cleanable cushion covers",
    ],
    dimensions: { height: "82cm", width: "225cm", depth: "94cm" },
    createdAt: "2026-11-14",
    popularity: 99,
    isPopular: true,
  },
  {
    id: "stockholm-charcoal-sofa",
    name: "Stockholm Charcoal 3-Seater",
    price: 840,
    category: "sofas",
    categoryLabel: "Sofas",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/Image (1).png",
    description:
      "Crisp mid-century silhouette upholstered in tightly woven charcoal wool-blend fabric, elevated on splayed Scandinavian oak legs.",
    features: [
      "High-durability wool-blend upholstery (50,000 rubs)",
      "Solid beech & birch frame with 10-year guarantee",
      "Supportive tailored seat cushions",
    ],
    dimensions: { height: "80cm", width: "210cm", depth: "88cm" },
    createdAt: "2026-10-25",
    popularity: 91,
  },
  {
    id: "haven-oat-sectional-sofa",
    name: "Haven Modular Oat Sofa",
    price: 1150,
    category: "sofas",
    categoryLabel: "Sofas",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/Image.png",
    description:
      "Deep-seated modular sofa in textured stone-oat weave designed for effortless family lounging and contemporary open-plan living.",
    features: [
      "Modular clips allow effortless reconfiguration",
      "Extra-wide tailored track armrests",
      "Includes two contrasting terracotta & linen pillows",
    ],
    dimensions: { height: "78cm", width: "250cm", depth: "102cm" },
    createdAt: "2026-10-11",
    popularity: 88,
  },
  {
    id: "solis-curved-boucle-sofa",
    name: "Solis Curved Bouclé Sofa",
    price: 1290,
    category: "sofas",
    categoryLabel: "Sofas",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/HeroImage.webp",
    description:
      "Generously rounded sculptural sofa upholstered in creamy alpaca-blend bouclé, softening modern architectural interiors.",
    features: [
      "Organic curved backrest & rolled arms",
      "Plush cream bouclé performance upholstery",
      "Concealed recessed plinth base",
    ],
    dimensions: { height: "76cm", width: "235cm", depth: "98cm" },
    createdAt: "2026-09-28",
    popularity: 93,
  },
  {
    id: "copenhagen-loveseat",
    name: "Copenhagen Compact Loveseat",
    price: 690,
    category: "sofas",
    categoryLabel: "Sofas",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/products/linen-sofa.jpg",
    description:
      "Two-seater apartment sofa combining airy Nordic proportions with plush natural linen cushions and warm oak legs.",
    features: [
      "Compact 165cm width ideal for city flats",
      "Pre-washed relaxed oatmeal linen covers",
      "Sinuous steel spring suspension",
    ],
    dimensions: { height: "80cm", width: "165cm", depth: "86cm" },
    createdAt: "2026-08-19",
    popularity: 80,
  },

  // ===================== LIGHT FITTINGS (5) =====================
  {
    id: "the-lucy-lamp",
    name: "The Lucy Lamp",
    price: 399,
    category: "light-fittings",
    categoryLabel: "Light fittings",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/light.png",
    description:
      "A sculptural spun-aluminum cone pendant lamp in matte charcoal with a warm brushed-brass interior reflector for gentle downward illumination.",
    features: [
      "Hand-spun matte black aluminum shade",
      "Warm gold-anodized interior reflector",
      "Adjustable 2m braided fabric suspension cord",
    ],
    dimensions: { height: "24cm", width: "42cm", depth: "42cm" },
    createdAt: "2026-11-16",
    popularity: 96,
    isNew: true,
  },
  {
    id: "solstice-copper-pendant-cluster",
    name: "Solstice Copper Pendant Trio",
    price: 275,
    category: "light-fittings",
    categoryLabel: "Light fittings",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/10029.jpg",
    description:
      "Cascading dome pendants in satin brushed copper that cast a warm, intimate amber glow over dining tables and kitchen islands.",
    features: [
      "Satin brushed solid copper shades",
      "Staggered height-adjustable ceiling canopy",
      "Compatible with dimmable warm-white E27 LEDs",
    ],
    dimensions: { height: "120cm", width: "45cm", depth: "45cm" },
    createdAt: "2026-11-05",
    popularity: 92,
  },
  {
    id: "atelier-brass-floor-lamp",
    name: "Atelier Brushed Brass Floor Lamp",
    price: 245,
    category: "light-fittings",
    categoryLabel: "Light fittings",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/10030.jpg",
    description:
      "Slender cantilevered floor lamp in aged satin brass with a directional cylindrical shade, crafted for reading beside an armchair.",
    features: [
      "Weighted solid brass circular base",
      "Foot-operated inline dimmer switch",
      "Precision cantilevered minimalist arm",
    ],
    dimensions: { height: "158cm", width: "32cm", depth: "32cm" },
    createdAt: "2026-10-14",
    popularity: 87,
  },
  {
    id: "nord-linen-shade-floor-lamp",
    name: "Nord Linen Drum Floor Lamp",
    price: 215,
    category: "light-fittings",
    categoryLabel: "Light fittings",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/10013.webp",
    description:
      "Tripod-footed brass standing lamp topped with a natural unbleached linen drum shade that diffuses soft ambient evening light.",
    features: [
      "Hand-sewn natural oatmeal linen drum shade",
      "Delicate brushed brass tripod stand",
      "Warm 2700K LED bulb included",
    ],
    dimensions: { height: "162cm", width: "40cm", depth: "40cm" },
    createdAt: "2026-09-20",
    popularity: 83,
  },
  {
    id: "vesper-matte-cone-pendant",
    name: "Vesper Mini Cone Pendant",
    price: 95,
    category: "light-fittings",
    categoryLabel: "Light fittings",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/light.png",
    description:
      "Compact architectural task pendant in powder-coated obsidian steel, ideal hung in pairs over bedside tables or breakfast bars.",
    features: [
      "Compact 26cm diameter spun steel shade",
      "Warm satin metallic inner coating",
      "Includes matching matte ceiling rose",
    ],
    dimensions: { height: "18cm", width: "26cm", depth: "26cm" },
    createdAt: "2026-08-12",
    popularity: 78,
  },

  // ===================== PLANT POTS (5) =====================
  {
    id: "terracotta-ribbed-planter",
    name: "Ribbed Terracotta Olive Planter",
    price: 68,
    category: "plant-pots",
    categoryLabel: "Plant pots",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/products/terracotta-planter.jpg",
    description:
      "Hand-turned raw Mediterranean terracotta planter featuring fine horizontal ribbing and a breathable clay wall that keeps roots healthy.",
    features: [
      "Breathable natural unglazed terracotta",
      "Includes matching drainage saucer",
      "Suitable for indoor olive trees and ficus",
    ],
    dimensions: { height: "32cm", width: "30cm", depth: "30cm" },
    createdAt: "2026-11-11",
    popularity: 94,
  },
  {
    id: "sienna-cork-planter-duo",
    name: "Sienna Stoneware Planter Duo",
    price: 82,
    category: "plant-pots",
    categoryLabel: "Plant pots",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/Image.png",
    description:
      "Pair of matte sand and warm terracotta glazed ceramic plant pots designed for tabletop greenery, trailing pothos, and snake plants.",
    features: [
      "Set of 2 nested matte ceramic planters",
      "Waterproof interior prevents surface rings",
      "Soft felt pads protect wooden plinths",
    ],
    dimensions: { height: "20cm", width: "19cm", depth: "19cm" },
    createdAt: "2026-10-21",
    popularity: 86,
  },
  {
    id: "sol-raw-clay-pot-trio",
    name: "Sol Raw Clay Planter Trio",
    price: 110,
    category: "plant-pots",
    categoryLabel: "Plant pots",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/pots.png",
    description:
      "Three organically shaped raw buff clay planters hand-molded with subtle thumb-textured walls for a serene botanical display.",
    features: [
      "Three graduated sizes (S, M, L)",
      "Hand-pinched tactile clay finish",
      "Frost-resistant up to -5°C for sheltered patios",
    ],
    dimensions: { height: "25cm", width: "24cm", depth: "24cm" },
    createdAt: "2026-09-29",
    popularity: 82,
  },
  {
    id: "verona-tall-terracotta-urn",
    name: "Verona Tall Terracotta Planter",
    price: 135,
    category: "plant-pots",
    categoryLabel: "Plant pots",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/products/terracotta-planter.jpg",
    description:
      "Statement floor-standing ribbed terracotta pot crafted in Tuscany, giving indoor trees and architectural palms a grounded sculptural base.",
    features: [
      "Extra-deep 42cm planting capacity",
      "Pre-drilled drainage hole with silicone plug",
      "Develops a rich natural patina over time",
    ],
    dimensions: { height: "42cm", width: "36cm", depth: "36cm" },
    createdAt: "2026-09-05",
    popularity: 85,
  },
  {
    id: "slate-fluted-herb-planter",
    name: "Slate Fluted Kitchen Planter",
    price: 45,
    category: "plant-pots",
    categoryLabel: "Plant pots",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/products/glazed-ceramic-vase.jpg",
    description:
      "Compact fluted stoneware cachepot in slate-and-cream reactive glaze, proportioned for windowsill herbs and succulents.",
    features: [
      "Fits standard 12cm nursery herb pots",
      "Wipe-clean satin glazed stoneware",
      "Hand-finished rim detailing",
    ],
    dimensions: { height: "15cm", width: "14cm", depth: "14cm" },
    createdAt: "2026-08-18",
    popularity: 74,
  },

  // ===================== CROCKERY (5) =====================
  {
    id: "speckled-stoneware-dinner-set",
    name: "Speckled Stoneware 12-Piece Set",
    price: 165,
    category: "crockery",
    categoryLabel: "Crockery",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/products/stoneware-crockery-set.jpg",
    description:
      "Complete four-place stoneware crockery set featuring matte sand and charcoal speckled glazes with organically raised rims.",
    features: [
      "Includes 4 dinner plates, 4 side plates, 4 bowls",
      "Dishwasher, microwave, and oven safe to 220°C",
      "Scratch-resistant matte mineral glaze",
    ],
    dimensions: { height: "18cm", width: "27cm", depth: "27cm" },
    createdAt: "2026-11-13",
    popularity: 95,
  },
  {
    id: "sand-matte-dinner-plates",
    name: "Sand Matte Dinner Plates (Set of 4)",
    price: 74,
    category: "crockery",
    categoryLabel: "Crockery",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/products/stoneware-crockery-set.jpg",
    description:
      "Set of four generously sized 27cm dinner plates wheel-thrown in speckled buff stoneware with a subtle raw clay foot.",
    features: [
      "Set of 4 artisan 27cm dinner plates",
      "Raised lip frames sauces and dressings",
      "Stackable flat-profile design",
    ],
    dimensions: { height: "2.5cm", width: "27cm", depth: "27cm" },
    createdAt: "2026-10-22",
    popularity: 87,
  },
  {
    id: "charcoal-ramen-bowls",
    name: "Charcoal Stoneware Bowls (Set of 4)",
    price: 62,
    category: "crockery",
    categoryLabel: "Crockery",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/products/stoneware-crockery-set.jpg",
    description:
      "Deep everyday noodle, grain, and soup bowls glazed in a moody matte volcanic charcoal with subtle warm iron flecks.",
    features: [
      "Set of 4 deep 750ml stoneware bowls",
      "Heat-retaining thick clay walls",
      "Dishwasher and microwave safe",
    ],
    dimensions: { height: "8cm", width: "17cm", depth: "17cm" },
    createdAt: "2026-10-01",
    popularity: 83,
  },
  {
    id: "sage-espresso-cup-set",
    name: "Sage Ceramic Espresso Cups (Set of 4)",
    price: 54,
    category: "crockery",
    categoryLabel: "Crockery",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/products/ceramic-tableware-pitcher.jpg",
    description:
      "Handleless tactile ceramic espresso tumblers dipped in muted eucalyptus sage and warm cream glaze.",
    features: [
      "Set of 4 110ml espresso tumblers",
      "Insulating stoneware keeps coffee hot longer",
      "Hand-dipped two-tone glaze",
    ],
    dimensions: { height: "7cm", width: "6.5cm", depth: "6.5cm" },
    createdAt: "2026-09-12",
    popularity: 80,
  },
  {
    id: "artisan-pasta-bowls",
    name: "Artisan Wide Pasta Bowls (Set of 4)",
    price: 79,
    category: "crockery",
    categoryLabel: "Crockery",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/products/stoneware-crockery-set.jpg",
    description:
      "Wide shallow bowls in warm oat-speckled stoneware, thoughtfully proportioned for handmade pasta, risottos, and seasonal salads.",
    features: [
      "Set of 4 wide 23cm pasta bowls",
      "Chip-resistant high-fired stoneware",
      "Naturally speckled matte glaze",
    ],
    dimensions: { height: "5.5cm", width: "23cm", depth: "23cm" },
    createdAt: "2026-08-29",
    popularity: 84,
  },

  // ===================== TABLEWARE (5) =====================
  {
    id: "sage-ceramic-carafe-set",
    name: "Sage Ceramic Carafe & Tumbler Set",
    price: 88,
    category: "tableware",
    categoryLabel: "Tableware",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/products/ceramic-tableware-pitcher.jpg",
    description:
      "Hand-thrown ceramic water carafe paired with two matching tumblers in matte cream and tranquil sage glaze for the dining table or nightstand.",
    features: [
      "Includes 1L carafe pitcher and 2 tumblers",
      "Precision drip-free pouring spout",
      "Lead-free food-safe satin interior glaze",
    ],
    dimensions: { height: "23cm", width: "11cm", depth: "11cm" },
    createdAt: "2026-11-09",
    popularity: 91,
  },
  {
    id: "travertine-serving-platter",
    name: "Honed Travertine Serving Platter",
    price: 96,
    category: "tableware",
    categoryLabel: "Tableware",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/products/marble-coffee-table.jpg",
    description:
      "Substantial natural stone serving board with softly bullnosed edges, naturally cool for presenting artisan cheeses and charcuterie.",
    features: [
      "Carved from solid natural travertine",
      "Food-safe matte mineral seal",
      "Recessed silicone feet protect table finishes",
    ],
    dimensions: { height: "2cm", width: "38cm", depth: "24cm" },
    createdAt: "2026-10-16",
    popularity: 82,
  },
  {
    id: "stoneware-sharing-platter",
    name: "Speckled Stoneware Sharing Platter",
    price: 58,
    category: "tableware",
    categoryLabel: "Tableware",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/products/stoneware-crockery-set.jpg",
    description:
      "Generous oval stoneware serving platter in warm sand speckle, crafted to anchor relaxed family-style dinners.",
    features: [
      "Oven-to-table thermal shock resistant",
      "Hand-trimmed organic oval rim",
      "Dishwasher safe",
    ],
    dimensions: { height: "3cm", width: "36cm", depth: "26cm" },
    createdAt: "2026-09-25",
    popularity: 78,
  },
  {
    id: "nordic-morning-pitcher",
    name: "Nordic Ceramic Milk & Pouring Jug",
    price: 42,
    category: "tableware",
    categoryLabel: "Tableware",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/products/ceramic-tableware-pitcher.jpg",
    description:
      "Compact hand-poured ceramic jug in soft ivory glaze, ideal for oat milk at breakfast or warm gravies at Sunday lunch.",
    features: [
      "350ml everyday pouring capacity",
      "Ergonomic pinched spout for clean pours",
      "Microwave and dishwasher safe",
    ],
    dimensions: { height: "13cm", width: "9cm", depth: "9cm" },
    createdAt: "2026-09-02",
    popularity: 75,
  },
  {
    id: "oak-table-serving-trivet",
    name: "Scandinavian Oak Dining Set Trivet",
    price: 48,
    category: "tableware",
    categoryLabel: "Tableware",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/10001.webp",
    description:
      "Interlocking solid white oak table trivet and coaster set that shields dining surfaces from hot cast-iron cookware.",
    features: [
      "Solid oiled European white oak",
      "Interlocking 2-piece trivet + 4 coasters",
      "Heat resistant up to 250°C",
    ],
    dimensions: { height: "2cm", width: "22cm", depth: "22cm" },
    createdAt: "2026-08-08",
    popularity: 72,
  },

  // ===================== CUTLERY (5) =====================
  {
    id: "champagne-brass-cutlery-16pc",
    name: "Champagne Brass 16-Piece Cutlery",
    price: 145,
    category: "cutlery",
    categoryLabel: "Cutlery",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/products/brass-cutlery-set.jpg",
    description:
      "Balanced 18/10 stainless steel cutlery finished in brushed champagne-brass PVD, presented in a linen-lined gift box for four settings.",
    features: [
      "4 knives, 4 forks, 4 tablespoons, 4 teaspoons",
      "Durable food-safe PVD brushed brass finish",
      "Ergonomic tapered teardrop handles",
    ],
    dimensions: { height: "4cm", width: "26cm", depth: "22cm" },
    createdAt: "2026-11-08",
    popularity: 94,
  },
  {
    id: "brushed-gold-place-setting",
    name: "Atelier Brass 4-Piece Place Setting",
    price: 48,
    category: "cutlery",
    categoryLabel: "Cutlery",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/products/brass-cutlery-set.jpg",
    description:
      "Single fine-dining place setting in satin matte champagne brass, weighted thoughtfully in the hand for effortless everyday use.",
    features: [
      "Includes dinner knife, fork, soup spoon & teaspoon",
      "18/10 surgical-grade stainless steel core",
      "Dishwasher safe on gentle cycle",
    ],
    dimensions: { height: "2cm", width: "23cm", depth: "6cm" },
    createdAt: "2026-10-18",
    popularity: 85,
  },
  {
    id: "champagne-salad-servers",
    name: "Champagne Brass Salad Servers",
    price: 52,
    category: "cutlery",
    categoryLabel: "Cutlery",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/products/brass-cutlery-set.jpg",
    description:
      "Long-handled sculptural salad fork and spoon in matte brushed champagne brass, bringing understated luster to seasonal table settings.",
    features: [
      "Set of 2 generous 28cm serving pieces",
      "Brushed satin finish resists fingerprints",
      "Arrives in reusable organic cotton pouch",
    ],
    dimensions: { height: "2cm", width: "28cm", depth: "7cm" },
    createdAt: "2026-09-18",
    popularity: 79,
  },
  {
    id: "brass-dessert-cutlery-set",
    name: "Satin Brass Pastry & Dessert Set",
    price: 64,
    category: "cutlery",
    categoryLabel: "Cutlery",
    designer: "liam-gallagher",
    designerName: "Liam Gallagher",
    image: "/assets/Images/products/brass-cutlery-set.jpg",
    description:
      "Eight-piece dessert fork and coffee spoon set in warm brushed brass, crafted for afternoon fika and dinner-party finales.",
    features: [
      "4 cake forks and 4 espresso/dessert spoons",
      "Scratch-resistant PVD titanium-brass coating",
      "Gift-ready minimalist presentation box",
    ],
    dimensions: { height: "3cm", width: "18cm", depth: "14cm" },
    createdAt: "2026-08-27",
    popularity: 77,
  },
  {
    id: "heritage-brass-steak-knives",
    name: "Heritage Brass Steak Knives (Set of 4)",
    price: 89,
    category: "cutlery",
    categoryLabel: "Cutlery",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/products/brass-cutlery-set.jpg",
    description:
      "Micro-serrated high-carbon steel steak knives finished in brushed champagne brass with perfectly balanced minimalist handles.",
    features: [
      "Set of 4 micro-serrated precision blades",
      "Full-tang weighted balance",
      "Hand-wash recommended for lasting edge",
    ],
    dimensions: { height: "2cm", width: "24cm", depth: "10cm" },
    createdAt: "2026-08-05",
    popularity: 81,
  },

  // ===================== HOMEWARE (5) =====================
  {
    id: "terracotta-linen-cushion-pair",
    name: "Terracotta & Ochre Linen Cushions",
    price: 76,
    category: "homeware",
    categoryLabel: "Homeware",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/Image.png",
    description:
      "Curated pair of architectural color-block and rust terracotta heavy-linen cushions filled with plush ethically sourced duck feathers.",
    features: [
      "Set of 2 50x50cm stonewashed linen cushions",
      "Concealed brass zipper closure",
      "Plush ethically sourced feather inner pads",
    ],
    dimensions: { height: "50cm", width: "50cm", depth: "14cm" },
    createdAt: "2026-11-06",
    popularity: 89,
  },
  {
    id: "cork-display-plinth-set",
    name: "Architectural Cork Display Plinths",
    price: 220,
    category: "homeware",
    categoryLabel: "Homeware",
    designer: "soren-lindholm",
    designerName: "Soren Lindholm",
    image: "/assets/Images/Image.png",
    description:
      "Cylindrical solid Portuguese cork pedestals that elevate ceramics, botanicals, and art books with warm organic texture.",
    features: [
      "100% sustainably harvested Portuguese cork",
      "Naturally sound-absorbing and lightweight",
      "Available as a staggered 2-height set",
    ],
    dimensions: { height: "65cm", width: "32cm", depth: "32cm" },
    createdAt: "2026-10-20",
    popularity: 86,
  },
  {
    id: "south-london-woven-throw",
    name: "South London Merino Wool Throw",
    price: 130,
    category: "homeware",
    categoryLabel: "Homeware",
    designer: "robert-smith",
    designerName: "Robert Smith",
    image: "/assets/Images/ImageBlock.png",
    description:
      "Generously sized herringbone-woven merino wool blanket in warm stone and cream, loomed in Scotland for crisp autumn evenings.",
    features: [
      "100% superfine Australian merino wool",
      "Hand-twisted rolled fringe detailing",
      "Generous 140 x 200cm drape",
    ],
    dimensions: { height: "1cm", width: "140cm", depth: "200cm" },
    createdAt: "2026-10-05",
    popularity: 84,
  },
  {
    id: "obsidian-arch-bookends",
    name: "Obsidian Sculptural Arch Bookends",
    price: 65,
    category: "homeware",
    categoryLabel: "Homeware",
    designer: "thom-yorke",
    designerName: "Thom Yorke",
    image: "/assets/Images/HeroImage.webp",
    description:
      "Heavy matte-black stoneware architectural arch objects designed to frame art monographs or stand solo on a console shelf.",
    features: [
      "Set of 2 weighted 1.4kg stoneware arches",
      "Non-slip velvet base pads",
      "Matte volcanic black mineral finish",
    ],
    dimensions: { height: "21cm", width: "14cm", depth: "8cm" },
    createdAt: "2026-09-16",
    popularity: 80,
  },
  {
    id: "studio-linen-wall-relief",
    name: "Atelier Plaster Relief Wall Art",
    price: 265,
    category: "homeware",
    categoryLabel: "Homeware",
    designer: "clara-lindqvist",
    designerName: "Clara Lindqvist",
    image: "/assets/Images/10013.webp",
    description:
      "Hand-sculpted monochrome gypsum relief panel framed in slim natural ash, bringing quiet shadow play to minimalist living rooms.",
    features: [
      "Individually hand-sculpted plaster texture",
      "Solid natural ash shadow-box frame",
      "Ready to hang horizontally or vertically",
    ],
    dimensions: { height: "90cm", width: "65cm", depth: "4cm" },
    createdAt: "2026-10-30",
    popularity: 90,
  },
]

export interface ProductFilterCriteria {
  categories?: string[]
  designers?: string[]
  prices?: string[]
  query?: string
  sort?: SortValue | string
}

export function matchesPriceRange(price: number, range: string): boolean {
  if (range === "0-100") return price >= 0 && price <= 100
  if (range === "101-250") return price >= 101 && price <= 250
  if (range === "250+") return price > 250
  return true
}

export function filterAndSortProducts(
  products: Product[],
  criteria: ProductFilterCriteria
): Product[] {
  const categories = (criteria.categories ?? []).filter(Boolean)
  const designers = (criteria.designers ?? []).filter(Boolean)
  const prices = (criteria.prices ?? []).filter(Boolean)
  const query = (criteria.query ?? "").trim().toLowerCase()

  const filtered = products.filter((product) => {
    if (categories.length > 0 && !categories.includes(product.category)) {
      return false
    }
    if (designers.length > 0 && !designers.includes(product.designer)) {
      return false
    }
    if (
      prices.length > 0 &&
      !prices.some((range) => matchesPriceRange(product.price, range))
    ) {
      return false
    }
    if (query) {
      const searchable =
        `${product.name} ${product.categoryLabel} ${product.designerName} ${product.description}`.toLowerCase()
      if (!searchable.includes(query)) return false
    }
    return true
  })

  const sorted = [...filtered]
  switch (criteria.sort) {
    case "asc":
      sorted.sort((a, b) => a.price - b.price)
      break
    case "dsc":
      sorted.sort((a, b) => b.price - a.price)
      break
    case "popular":
      sorted.sort((a, b) => b.popularity - a.popularity)
      break
    case "date":
    default:
      sorted.sort(
        (a, b) =>
          new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
      )
      break
  }

  return sorted
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id)
}

export function getRelatedProducts(product: Product, count = 4): Product[] {
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  )
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id
  )
  return [...sameCategory, ...others].slice(0, count)
}

export function getNewCeramics(count = 4): Product[] {
  const featured = PRODUCTS.filter((p) => p.isNew)
  if (featured.length >= count) return featured.slice(0, count)
  return PRODUCTS.slice(0, count)
}

export function getPopularProducts(count = 4): Product[] {
  return [...PRODUCTS]
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, count)
}
