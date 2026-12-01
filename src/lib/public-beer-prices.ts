/** Public beer-box prices cited on the beer-prices page. Dated. No invented discounts. */
export const PUBLIC_BEER_CHECK_DATE = "1 December 2026";

export const publicBintangBoxes = [
  {
    shop: "MadeBrings listed catalog",
    item: "Bintang Beer Box (330ml bottles)",
    priceLabel: "Rp 595.000",
    href: "/product/bintang-beer-box",
    note: "Our Abianbase shelf",
  },
  {
    shop: "WowBooze Bali",
    item: "Bintang Beer Box (24 × 330ml)",
    priceLabel: "Rp 595.000",
    href: "https://wowbooze.com/product/1-box-bintang-330ml-bottle/",
    note: "Public product page",
  },
  {
    shop: "The Boogaloo Bali",
    item: "Bintang Beer (24 Pack bottles)",
    priceLabel: "Rp 600.000",
    href: "https://theboogaloobali.com/collections/beer-ciders",
    note: "Public beer collection; cans listed at Rp 595.000",
  },
  {
    shop: "GoDrinks Bali",
    item: "Bintang (small) 24 bottles",
    priceLabel: "Rp 720.000",
    href: "https://godrinksbali.com/beers/",
    note: "Public beers page",
  },
] as const;
