import { cdnImage } from "@/lib/commerce/images";
import type { BlogPost } from "@/lib/blog";
import { PUBLIC_BEER_CHECK_DATE, publicBintangBoxes } from "@/lib/public-beer-prices";

export const commercialPosts: BlogPost[] = [
  {
    slug: "beer-prices-bali",
    intent: "commercial",
    query: "how much is a beer in Bali",
    bookingHref: "/",
    priceProductIds: [
      "singaraja-pilsner-330",
      "bintang-330",
      "bintang-330-6pack",
      "bintang-beer-box",
      "singaraja-pilsner-box",
      "ice-bag-4kg",
    ],
    inclusions: [
      "Listed neighborhood beer prices from the Abianbase shop — not a beach-club menu",
      "Singaraja, Bintang, San Miguel, six-packs, and boxes you can add to the same WhatsApp order",
      "A dated public-price table citing WowBooze, Boogaloo, and GoDrinks pages checked 29 December 2026",
      "Delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot when Made confirms the pin",
      "Cash or bank transfer; 21+",
    ],
    answer:
      "Tourists who search how much is a beer in Bali, cheap beer Bali, or alcohol prices in Bali usually see beach-club menus and 24/7 warehouses. MadeBrings is a family shop in Abianbase, Badung, owned by Made Hendrik. WhatsApp the listed neighborhood prices for delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot. Singaraja pilsner 330ml is Rp 22.000. Bintang 330ml is Rp 35.000, a six-pack is Rp 200.000, and a Bintang box is Rp 595.000. A 4kg ice bag is Rp 25.000. On 29 December 2026, WowBooze listed a 24×330ml Bintang box at Rp 595.000, Boogaloo listed a bottle 24-pack at Rp 600.000, and GoDrinks listed a Bintang 320ml 12-pack at Rp 330.000 plus a 490ml 12-pack at Rp 448.000. We do not claim to be the cheapest shop in Bali. Stock is confirmed in chat. You must be 21 or older.",
    faqs: [
      {
        question: "How much is a Bintang in Bali from MadeBrings?",
        answer:
          "A 330ml bottle is listed at Rp 35.000, a six-pack at Rp 200.000, and a box at Rp 595.000. Chat to confirm stock. Delivery cost is extra and depends on your villa pin.",
      },
      {
        question: "Is MadeBrings the cheapest beer delivery in Bali?",
        answer:
          "We do not claim that. On 29 December 2026 our listed Bintang box was Rp 595.000, WowBooze’s public 24×330ml box was Rp 595.000, Boogaloo’s bottle 24-pack was Rp 600.000, and GoDrinks listed a Bintang 320ml 12-pack at Rp 330.000 and a 490ml 12-pack at Rp 448.000 — different pack sizes, not the same 24×330ml box. Mini marts and beach clubs vary. Compare the listed numbers, then WhatsApp us.",
      },
      {
        question: "How much is a cheap local beer in Bali?",
        answer:
          "Singaraja pilsner 330ml is listed at Rp 22.000, and a Singaraja box at Rp 440.000. That is the neighborhood bottle people around Abianbase actually drink.",
      },
      {
        question: "Do these beer prices include delivery?",
        answer:
          "No. Shelf prices are listed on the shop. Delivery cost is confirmed on WhatsApp for your pin. We do not publish a fake island-wide free-delivery claim.",
      },
    ],
    title: "How much is a beer in Bali? Listed villa prices from Abianbase",
    description:
      "Beer prices in Bali from MadeBrings: Singaraja Rp 22.000, Bintang Rp 35.000, six-pack Rp 200.000, box Rp 595.000. WhatsApp delivery to Canggu and nearby villas. 21+.",
    excerpt:
      "How much is a beer in Bali if you skip the beach-club list? Listed Abianbase prices, plus public Bintang box numbers from WowBooze, Boogaloo, and GoDrinks checked 29 December 2026.",
    keywords: [
      "how much is a beer in Bali",
      "beer prices Bali",
      "cheap beer Bali",
      "cheap beer delivery Bali",
      "alcohol prices in Bali",
      "Bintang price Bali",
      "cost of beer in Bali",
      "Singaraja beer price",
      "beer delivery Bali",
      "Bintang delivery Bali",
    ],
    datePublished: "2026-11-24",
    dateModified: "2026-12-29",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1571613316887-6f8d5cbf7ef7"),
    heroAlt: "Cold beer bottles on a table — the villa restock tourists price-check in Bali",
    sections: [
      {
        paragraphs: [
          "“How much is a beer in Bali” is a tourist query, not a nightlife query. People want a number they can trust before they WhatsApp a stranger. This page uses MadeBrings’ listed catalog and public competitor pages checked on 29 December 2026. It does not invent a “cheapest in Bali” badge.",
          "MadeBrings is a family shop in Abianbase, Badung. The booking page is the homepage. Chat first so stock is real.",
        ],
      },
      {
        heading: "Listed MadeBrings beer prices",
        paragraphs: [
          "These are the same numbers as the shop. Stock moves. A six-pack or a box is the usual villa order; a single bottle is useful if you only need one cold drink tonight.",
        ],
        list: [
          "Singaraja Pilsner 330ml — Rp 22.000",
          "Bintang 330ml — Rp 35.000",
          "Bintang six-pack — Rp 200.000",
          "Bintang box — Rp 595.000",
          "Singaraja box — Rp 440.000",
          "4kg ice bag — Rp 25.000",
        ],
        link: {
          href: "/shop/beer-cider",
          label: "Open the beer and cider shelf",
        },
      },
      {
        heading: "Public Bintang pack prices, 29 December 2026",
        paragraphs: [
          "We read public pages only. We did not mystery-shop, and we did not copy logged-in or promo prices. Update this table when those pages or our catalog change. GoDrinks’ listed SKUs this check are a 12 × 320ml pack and a 490ml 12-pack, not a 24 × 330ml bottle box.",
        ],
        table: {
          headers: ["Shop", "Listed pack", "Public price", "Checked"],
          rows: publicBintangBoxes.map((row) => [
            row.shop,
            row.item,
            row.priceLabel,
            PUBLIC_BEER_CHECK_DATE,
          ]),
        },
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "See the neighborhood shop vs 24/7 methodology",
        },
      },
      {
        heading: "How to order beer at these prices",
        paragraphs: [
          "Browse the shop, then tap Order now. WhatsApp Made Hendrik with the villa pin, the beers, and cash or bank transfer. We confirm stock and the delivery cost. 21+ only.",
        ],
        link: {
          href: "/",
          label: "Book beer delivery on the money page",
        },
      },
    ],
  },
  {
    slug: "bintang-delivery-bali",
    intent: "commercial",
    query: "Bintang delivery Bali",
    bookingHref: "/",
    priceProductIds: [
      "bintang-330",
      "bintang-330-6pack",
      "bintang-beer-box",
      "bintang-radler-lemon-330",
      "bintang-crystal-330",
      "ice-bag-4kg",
    ],
    inclusions: [
      "Listed Bintang bottles, six-packs, and boxes from the Abianbase cooler",
      "Radler and Crystal when they are in stock — confirmed in WhatsApp",
      "A 4kg ice bag you can add so the bottles stay cold after the ride",
      "Delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot after the pin is confirmed",
      "Cash or bank transfer; 21+",
    ],
    answer:
      "Bintang delivery in Bali from MadeBrings is a WhatsApp order from a family shop in Abianbase, Badung, owned by Made Hendrik. Tourists who search Bintang delivery Canggu, Bintang box delivery, or order Bintang to a villa want a listed neighborhood price, not a beach-club menu. A 330ml Bintang bottle is Rp 35.000, a six-pack is Rp 200.000, and a Bintang box is Rp 595.000. Add a 4kg ice bag at Rp 25.000 so the bottles stay cold after the ride. We run to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot once Made confirms the villa pin and what is in the cooler. This is not a 24/7 warehouse and we do not publish a 30-minute promise. Pay cash or bank transfer after the chat. You must be 21 or older. Open the booking page, then tap Order now.",
    faqs: [
      {
        question: "How much is Bintang delivery in Bali from MadeBrings?",
        answer:
          "Listed: Rp 35.000 a 330ml bottle, Rp 200.000 a six-pack, Rp 595.000 a box. Ice is Rp 25.000 per 4kg bag. Delivery cost for your pin is confirmed on WhatsApp. We do not claim free island-wide delivery.",
      },
      {
        question: "Do you deliver a Bintang box to Canggu villas?",
        answer:
          "Yes, when stock and the pin make sense. Send the villa name or a map pin, how many boxes, and cash or bank transfer. Made confirms before a rider leaves Abianbase.",
      },
      {
        question: "Can I add Radler or Crystal to a Bintang order?",
        answer:
          "Ask in the same chat. Radler Lemon and Crystal are listed when we have them. Six-packs and boxes sit next to regular Bintang on the beer shelf.",
      },
      {
        question: "Are you cheaper than 24/7 Bintang delivery?",
        answer:
          "We list our shelf price. On 29 December 2026 WowBooze published the same 24×330ml box at Rp 595.000 and Boogaloo published a bottle 24-pack at Rp 600.000. We do not invent a cheapest-in-Bali badge. Compare the numbers, then chat us.",
      },
    ],
    title: "Bintang delivery in Bali: villa boxes from Abianbase",
    description:
      "Bintang delivery in Canggu and Bali from MadeBrings. Listed 330ml Rp 35.000, six-pack Rp 200.000, box Rp 595.000. WhatsApp a villa pin. Ice extra. 21+.",
    excerpt:
      "Need a Bintang box at the villa? Listed Abianbase prices, WhatsApp checkout, and ice in the same run to Canggu, Seminyak, Kuta, Ubud, or Tanah Lot.",
    keywords: [
      "Bintang delivery Bali",
      "Bintang delivery Canggu",
      "Bintang box delivery",
      "order Bintang villa Bali",
      "Bintang six pack delivery",
      "beer delivery Canggu",
      "Bintang 24 pack Bali",
      "WhatsApp Bintang delivery",
    ],
    datePublished: "2026-12-01",
    dateModified: "2026-12-29",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1436076863939-06870fe779c2"),
    heroAlt: "Cold lager bottles — the Bintang villa restock tourists order in Bali",
    sections: [
      {
        paragraphs: [
          "“Bintang delivery Bali” is the query after a villa group lands and the fridge is empty. The 24/7 warehouses will sell you speed. MadeBrings sells the listed neighborhood box from Abianbase, with ice in the same WhatsApp order.",
          "This page is the Bintang-only booking note. The money page still takes the actual order. Chat first so the cooler is real.",
        ],
        link: {
          href: "/",
          label: "Book Bintang delivery on the money page",
        },
      },
      {
        heading: "Listed Bintang prices",
        paragraphs: [
          "These are the same numbers as the shop. A six-pack covers a small table. A box is the usual villa restock. Singles are useful if you only need one cold bottle tonight.",
        ],
        list: [
          "Bintang 330ml — Rp 35.000",
          "Bintang six-pack — Rp 200.000",
          "Bintang box — Rp 595.000",
          "Bintang Radler Lemon 330ml — Rp 35.000 when in stock",
          "Bintang Crystal 330ml — Rp 35.000 when in stock",
          "4kg ice bag — Rp 25.000",
        ],
        link: {
          href: "/shop/beer-cider",
          label: "Open the beer and cider shelf",
        },
      },
      {
        heading: "How to order Bintang to a Canggu or Seminyak villa",
        paragraphs: [
          "Tap Order now. Send the villa name or pin, “Bintang” plus bottle, six-pack, or box, ice if you need it, and cash or bank transfer. Made Hendrik confirms stock and whether that pin works today.",
          "If you also want Singaraja, Smirnoff Ice, cola, or water, add them in the same chat so one rider carries the run.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "See dated public Bintang box prices",
        },
      },
      {
        heading: "Bintang vs the rest of the cooler",
        paragraphs: [
          "Bintang is the tourist default. Neighbors around Abianbase often drink Singaraja at Rp 22.000 a bottle. If you want the cheaper local pilsner, say so. If you want 24/7 overnight spirits, the comparison page explains who that job belongs to.",
        ],
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "Neighborhood shop vs 24/7 alcohol delivery",
        },
      },
    ],
  },
  {
    slug: "smirnoff-ice-delivery-bali",
    intent: "commercial",
    query: "Smirnoff Ice delivery Bali",
    bookingHref: "/",
    priceProductIds: [
      "smirnoff-ice-275",
      "smirnoff-ice-green-apple-275",
      "smirnoff-ice-pink-lemonade-275",
      "smirnoff-ice-275-6pack",
      "smirnoff-ice-box",
      "ice-bag-4kg",
    ],
    inclusions: [
      "Listed original, green apple, and pink lemonade Ice from the Abianbase cooler",
      "Singles, six-packs, and a mixed box when Made confirms the flavours",
      "A 4kg ice bag you can add so the bottles stay cold after the ride",
      "Delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot after the pin is confirmed",
      "Cash or bank transfer; 21+",
    ],
    answer:
      "Smirnoff Ice delivery in Bali from MadeBrings is a WhatsApp order from a family shop in Abianbase, Badung, owned by Made Hendrik. Tourists who search Smirnoff Ice Canggu, Ice delivery Bali, or ready to drink villa order want original, green apple, or pink lemonade without mixing a bar. A 275ml bottle is listed at Rp 35.000, a six-pack at Rp 200.000, and a Smirnoff Ice box at Rp 675.000. Add a 4kg ice bag at Rp 25.000 so the bottles stay cold after the ride to Canggu, Seminyak, Kuta, Ubud, or Tanah Lot. Flavours run out — apple and pink faster than original — so Made confirms the cooler before a rider leaves. This is not a 24/7 warehouse and we do not publish a 30-minute promise. Pay cash or bank transfer after the chat. You must be 21 or older. Open the booking page, then tap Order now.",
    faqs: [
      {
        question: "How much is Smirnoff Ice delivery in Bali from MadeBrings?",
        answer:
          "Listed: Rp 35.000 a 275ml bottle, Rp 200.000 a six-pack, Rp 675.000 a box. Ice is Rp 25.000 per 4kg bag. Delivery cost for your pin is confirmed on WhatsApp.",
      },
      {
        question: "Do you have green apple and pink lemonade Ice?",
        answer:
          "Those flavours are listed when they are in the cooler. Apple and pink run out faster than original. Ask in the same WhatsApp as the rest of the villa order.",
      },
      {
        question: "Can I mix flavours in a Smirnoff Ice box?",
        answer:
          "Often yes. Tell Made which mix you want. If a flavour is short, we will say so before anyone rides out of Abianbase.",
      },
      {
        question: "Is Smirnoff Ice the same as beer delivery?",
        answer:
          "It is ready-to-drink, not beer. It sits on a different shelf from Bintang. You can still add beer, cola, and ice in the same chat. 21+ only.",
      },
    ],
    title: "Smirnoff Ice delivery in Bali: original, apple, and pink to the villa",
    description:
      "Smirnoff Ice delivery in Canggu and Bali from MadeBrings. Listed 275ml Rp 35.000, six-pack Rp 200.000, box Rp 675.000. WhatsApp flavours and a villa pin. 21+.",
    excerpt:
      "Need Smirnoff Ice at the villa? Listed Abianbase prices for original, green apple, and pink lemonade, plus ice in the same WhatsApp run.",
    keywords: [
      "Smirnoff Ice delivery Bali",
      "Smirnoff Ice Canggu",
      "Smirnoff Ice Bali",
      "ready to drink delivery Canggu",
      "RTD delivery Bali",
      "pink lemonade Smirnoff Bali",
      "green apple Smirnoff Ice",
      "Ice six pack delivery Bali",
    ],
    datePublished: "2026-12-15",
    dateModified: "2026-12-29",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1514362545857-3bc16c4c7d1b"),
    heroAlt: "Ready-to-drink bottles on ice — the Smirnoff Ice villa restock tourists order in Bali",
    sections: [
      {
        paragraphs: [
          "“Smirnoff Ice delivery Bali” is the query after a villa group wants cans that do not need a mixer. The 24/7 warehouses will sell you a spirit catalog. MadeBrings sells the listed Ice from Abianbase, with ice bags in the same WhatsApp order.",
          "This page is the ready-to-drink booking note. The money page still takes the actual order. Chat first so the cooler is real.",
        ],
        link: {
          href: "/",
          label: "Book Smirnoff Ice delivery on the money page",
        },
      },
      {
        heading: "Listed Smirnoff Ice prices",
        paragraphs: [
          "These are the same numbers as the shop. A six-pack covers a small table. A box is the usual villa restock. Apple and pink sell through faster than original.",
        ],
        list: [
          "Smirnoff Ice 275ml — Rp 35.000",
          "Smirnoff Ice Green Apple 275ml — Rp 35.000 when in stock",
          "Smirnoff Ice Pink Lemonade 275ml — Rp 35.000 when in stock",
          "Smirnoff Ice six-pack — Rp 200.000",
          "Smirnoff Ice box — Rp 675.000",
          "4kg ice bag — Rp 25.000",
        ],
        link: {
          href: "/shop/rtd",
          label: "Open the ready-to-drink shelf",
        },
      },
      {
        heading: "How to order Ice to a Canggu or Seminyak villa",
        paragraphs: [
          "Tap Order now. Send the villa name or pin, the flavours, six-pack or box, ice if you need it, and cash or bank transfer. Made Hendrik confirms what is actually cold.",
          "If you also want Bintang, cola, or water, add them in the same chat so one rider carries the run.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Also see listed beer prices in Bali",
        },
      },
      {
        heading: "Ice vs beer for a first-night fridge",
        paragraphs: [
          "Ice is the no-mixer option. Bintang is the tourist beer default. Neighbors around Abianbase often drink Singaraja. Mix the table if you want — just say so in WhatsApp before we pack the bag.",
        ],
        link: {
          href: "/blog/bintang-delivery-bali",
          label: "Bintang delivery in Bali",
        },
      },
    ],
  },
  {
    slug: "alcohol-near-me-bali",
    intent: "commercial",
    query: "alcohol near me Bali",
    bookingHref: "/",
    priceProductIds: [
      "singaraja-pilsner-330",
      "bintang-330-6pack",
      "smirnoff-ice-275",
      "ice-bag-4kg",
      "aqua-mineral-600-box",
    ],
    inclusions: [
      "WhatsApp alcohol delivery from a real Abianbase shop, not a 24/7 warehouse map pin",
      "Coverage for guests who typed alcohol near me in Canggu, Kerobokan, Seminyak, or Kuta",
      "Listed beer, Smirnoff Ice, mixers, ice, and water",
      "Cash or bank transfer after stock confirmation; 21+",
    ],
    answer:
      "If you searched alcohol near me in Bali and do not know Abianbase from Canggu, you are the guest this shop is built for. MadeBrings is a family alcohol delivery service in Abianbase, Mengwi, Badung, run by Made Hendrik. The shop sits inland of Kerobokan, close enough to restock villas in Canggu, Seminyak, and Kuta when WhatsApp confirms the pin. Listed starter prices include Singaraja from Rp 22.000, Bintang from Rp 35.000, a six-pack at Rp 200.000, Smirnoff Ice from Rp 35.000, and a 4kg ice bag at Rp 25.000. Send a villa name or Google pin, the drinks you want, and cash or bank transfer. This is not a 24-hour map pin that appears as an always-open warehouse. We confirm stock before a rider leaves. You must be 21 or older.",
    faqs: [
      {
        question: "I searched alcohol near me — can MadeBrings deliver?",
        answer:
          "If you are in or near Abianbase, Canggu, Kerobokan, Seminyak, Kuta, Ubud, or Tanah Lot, WhatsApp the pin. Made confirms whether that run is possible today. We are not a 24/7 Google pin.",
      },
      {
        question: "Where is the shop if I want to visit?",
        answer:
          "Abianbase, Mengwi, Badung, Bali. Open Google Maps from the contact page. Many guests still prefer delivery because they do not know the inland roads.",
      },
      {
        question: "Is this closer than a Canggu 24/7 warehouse?",
        answer:
          "For inland villas around Mengwi, Abianbase, and the quiet edge of Kerobokan, often yes. For a 2am spirit run in central Canggu, a 24/7 operator is the better tool. Use the comparison page.",
      },
      {
        question: "What should a lost tourist order first?",
        answer:
          "A Bintang or Smirnoff Ice six-pack, one ice bag, and drinking water. Add cola if you already have a bottle in the suitcase.",
      },
    ],
    title: "Alcohol near me in Bali: a family shop in Abianbase, not a 24/7 pin",
    description:
      "Searched alcohol near me in Canggu or Bali? MadeBrings is a family shop in Abianbase. WhatsApp for beer, Ice, and ice to your villa. Neighborhood prices, 21+.",
    excerpt:
      "Tourists type alcohol near me because they do not know Abianbase from Canggu. Chat the villa pin — MadeBrings delivers from a real family shop, not a 24/7 warehouse.",
    keywords: [
      "alcohol near me Bali",
      "alcohol near me Canggu",
      "liquor store near me Bali",
      "beer near me Canggu",
      "Abianbase bottle shop",
      "Kerobokan alcohol delivery",
      "Mengwi beer shop",
      "alcohol delivery near me Bali",
    ],
    datePublished: "2026-11-24",
    dateModified: "2026-12-29",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1528183429752-a97d0bf99b5a"),
    heroAlt: "Bali village road inland of the beach — the Abianbase side of an alcohol near me search",
    sections: [
      {
        paragraphs: [
          "Alcohol near me is the query of someone who just landed, opened Maps, and does not know whether they are in Canggu, Kerobokan, or inland Badung. MadeBrings is the shop in Abianbase. We deliver when the pin and the cooler both work.",
          "If you wanted a 24/7 spirit catalog at 2am, use a warehouse that publishes those hours. This page is for a villa fridge tonight at neighborhood prices.",
        ],
      },
      {
        heading: "Where “near me” actually is",
        paragraphs: [
          "Abianbase sits in Mengwi, Badung — inland of Kerobokan, a short ride from Canggu, and on the way toward Ubud. Tourists rarely search the village name. They search the beach they heard of. Send the villa name anyway.",
        ],
        list: [
          "Close hops: Abianbase, Mengwi, Kerobokan, Canggu, Seminyak, Kuta",
          "Planned hops: Ubud and Tanah Lot when WhatsApp says the distance works",
        ],
        link: {
          href: "/contact",
          label: "Open the map and WhatsApp the shop",
        },
      },
      {
        heading: "How to book from a near-me search",
        paragraphs: [
          "Open the money page, tap Order now, and paste your Google pin. List beer, Ice, ice, and water. Made replies with stock, the delivery cost, and cash or transfer. 21+ only.",
        ],
        link: {
          href: "/",
          label: "Book alcohol delivery from Abianbase",
        },
      },
      {
        heading: "Price-check before you chat",
        paragraphs: [
          "If the near-me search was really a price search, use the beer prices page. It lists Singaraja, Bintang, and public competitor pack numbers dated 29 December 2026.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "How much is a beer in Bali?",
        },
      },
    ],
  },
  {
    slug: "ice-delivery-bali",
    intent: "commercial",
    query: "ice delivery Bali",
    bookingHref: "/",
    priceProductIds: [
      "ice-bag-4kg",
      "rent-ice-box-3-days",
      "aqua-mineral-600-box",
      "coca-cola-original-250",
      "bintang-330-6pack",
    ],
    inclusions: [
      "4kg ice bags packed last so they still exist at the villa",
      "Optional 3-day ice-box rental if the villa has no esky",
      "Mixers, water, and beer in the same WhatsApp run",
      "Drop-off in Canggu, Seminyak, Kuta, Ubud, and Tanah Lot when Made confirms the pin",
      "Cash or bank transfer; 21+ if the order includes alcohol",
    ],
    answer:
      "Villa groups in Canggu and Seminyak run out of ice faster than beer. MadeBrings delivers 4kg ice bags at Rp 25.000 and a 3-day ice-box rental at Rp 150.000 from the family shop in Abianbase, Badung, owned by Made Hendrik. Add Aqua 24x600ml at Rp 65.000, Coca-Cola from Rp 9.000, tonic, and a Bintang six-pack at Rp 200.000 in the same WhatsApp order so one rider can fill the fridge. Ice delivery Bali from a neighborhood shop means the bag is packed last and the pin is confirmed before anyone leaves. We do not publish a 30-minute SLA or free island-wide ice runs. Chat first with the villa name or a map pin. You must be 21 or older if the order includes alcohol. Pay cash or bank transfer after we confirm stock.",
    faqs: [
      {
        question: "Can I order ice delivery in Canggu without beer?",
        answer:
          "Yes. Ice bags, the 3-day ice box, Aqua, and mixers can go in a WhatsApp order on their own. If the bag is the only item, Made still confirms whether that pin is worth a dedicated run today.",
      },
      {
        question: "How much is ice delivery in Bali from MadeBrings?",
        answer:
          "A 4kg bag is listed at Rp 25.000. The 3-day ice-box rental is Rp 150.000, ice sold separately. Delivery cost is quoted in the chat for your pin.",
      },
      {
        question: "Will the ice still be ice when it arrives?",
        answer:
          "We pack ice last and we will not promise a 30-minute window we cannot keep. If the pin is far — Ubud or Tanah Lot — say so early so the bag is not a melted errand.",
      },
      {
        question: "Can I add beer and cola to the ice run?",
        answer:
          "Yes. That is the usual villa fridge order. A Bintang six-pack is listed at Rp 200.000. You must be 21 or older for alcohol.",
      },
    ],
    title: "Ice delivery in Bali: bags, esky rental, and a villa mixer run",
    description:
      "Ice delivery in Canggu and Bali from MadeBrings. 4kg bags Rp 25.000, 3-day ice box Rp 150.000, plus water, cola, and beer on the same WhatsApp order. 21+.",
    excerpt:
      "The villa fridge fails on ice first. Chat MadeBrings in Abianbase for 4kg bags, a 3-day esky, and the beer or mixers that sit next to them.",
    keywords: [
      "ice delivery Bali",
      "ice delivery Canggu",
      "buy ice Canggu",
      "esky rental Bali",
      "ice bag villa Bali",
      "mixer delivery Canggu",
      "water delivery villa Bali",
      "ice and beer delivery Bali",
    ],
    datePublished: "2026-11-24",
    dateModified: "2026-11-24",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1560008511-11c007ffdd63"),
    heroAlt: "Ice and cold drinks for a Bali villa fridge restock",
    sections: [
      {
        paragraphs: [
          "Ice delivery Bali is a villa job, not a cocktail-bar job. Groups in Canggu and Seminyak finish the bag before they finish the six-pack. MadeBrings keeps 4kg bags and a 3-day ice box on the same shelf as beer and cola.",
          "We pack ice last. We still confirm the pin. Far runs only happen when the chat says they can.",
        ],
      },
      {
        heading: "What to add next to the ice",
        paragraphs: [
          "A useful first order is one or two ice bags, drinking water, and either a Bintang six-pack or cola if you already have spirits. Rent the ice box if the villa esky is missing or cracked.",
        ],
        list: [
          "4kg ice bag — Rp 25.000 listed",
          "3-day ice-box rental — Rp 150.000 listed, ice extra",
          "Aqua 24 × 600ml — Rp 65.000 listed",
          "Coca-Cola 250ml — from Rp 9.000 listed",
        ],
        link: {
          href: "/shop/ice-water",
          label: "Open the ice, water, and esky shelf",
        },
      },
      {
        heading: "How to book ice delivery",
        paragraphs: [
          "Use the money page, tap Order now, and write “ice” plus the villa name in the first message. Made replies with stock, whether the pin works today, and cash or transfer. Add beer only if everyone receiving the order is 21 or older.",
        ],
        link: {
          href: "/",
          label: "Book ice and drinks on the money page",
        },
      },
    ],
  },
  {
    slug: "alcohol-delivery-canggu",
    intent: "commercial",
    query: "alcohol delivery Canggu",
    bookingHref: "/",
    priceProductIds: [
      "singaraja-pilsner-330",
      "bintang-330",
      "bintang-330-6pack",
      "smirnoff-ice-275",
      "ice-bag-4kg",
      "rent-ice-box-3-days",
    ],
    inclusions: [
      "WhatsApp stock check before the rider leaves Abianbase",
      "Beer, cider, Smirnoff Ice, mixers, ice, water, and snacks from the listed shop",
      "Drop-off at a Canggu, Berawa, or Pererenan villa or homestay when Made confirms the run",
      "Cash or bank transfer after confirmation",
      "Ice bags and a 3-day ice-box rental you can add to the same chat",
    ],
    answer:
      "MadeBrings offers alcohol delivery in Canggu from a family shop in Abianbase, Badung, run by Made Hendrik. Tourists who type alcohol near me after a scooter ride through Berawa or Pererenan can WhatsApp a villa name or map pin, the drinks they want, and whether they will pay cash or bank transfer. The listed cooler is built for villa restocks: Singaraja pilsner from Rp 22.000, Bintang from Rp 35.000 a bottle or Rp 200.000 for a six-pack, Smirnoff Ice from Rp 35.000, mixers, a 4kg ice bag at Rp 25.000, and a 3-day ice-box rental at Rp 150.000. This is not a 24-hour Canggu warehouse and we do not publish a 30-minute promise. Stock is confirmed in the chat, then a rider comes when Made says the run is possible. You must be 21 or older. Delivery cost depends on the pin you send. Browse the shop, then order on WhatsApp.",
    faqs: [
      {
        question: "Does MadeBrings deliver alcohol to Canggu villas?",
        answer:
          "Yes. We are a family shop in Abianbase and we arrange alcohol delivery to Canggu, Berawa, and Pererenan when the order and the pin make sense. Chat first with your villa name.",
      },
      {
        question: "How much is beer delivery in Canggu from MadeBrings?",
        answer:
          "Singaraja 330ml is listed at Rp 22.000, Bintang 330ml at Rp 35.000, and a Bintang six-pack at Rp 200.000. Ice is Rp 25.000 per 4kg bag. Delivery cost is confirmed on WhatsApp.",
      },
      {
        question: "Can I get ice and mixers with the alcohol in Canggu?",
        answer:
          "Yes. Add Coca-Cola, Sprite, tonic, Red Bull, Aqua, snacks, ice bags, or the 3-day ice-box rental in the same WhatsApp order as the beer.",
      },
      {
        question: "Are you a 24/7 Canggu bottle shop?",
        answer:
          "No. MadeBrings is a neighborhood shop, not a 24-hour warehouse. We confirm whether a rider can come today in the chat. Do not assume late-night stock without asking.",
      },
    ],
    title: "Alcohol delivery in Canggu: villa prices from a family shop",
    description:
      "WhatsApp alcohol delivery in Canggu from MadeBrings in Abianbase. Beer, Ice, mixers, and ice bags to your villa. Neighborhood prices, cash or transfer, 21+.",
    excerpt:
      "Landed in Canggu and the villa fridge is empty? Chat MadeBrings in Abianbase for beer, mixers, and ice at neighborhood prices — not beach-club mark-up.",
    keywords: [
      "alcohol delivery Canggu",
      "alcohol delivery Bali",
      "beer delivery Canggu",
      "Bintang delivery Canggu",
      "villa drinks delivery Canggu",
      "alcohol near me Canggu",
      "Canggu bottle shop delivery",
      "Pererenan alcohol delivery",
      "Berawa beer delivery",
    ],
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1510414696678-2415ad8474aa"),
    heroAlt: "Tropical beach light near Canggu, the kind of stay that needs a cold villa fridge",
    sections: [
      {
        paragraphs: [
          "Most “alcohol delivery Canggu” results are 24/7 warehouses competing on speed. MadeBrings is the other option: a family shop in Abianbase, a short inland ride from Canggu, selling the beer, Ice, mixers, and ice that villa groups actually finish.",
          "If you do not know the area — first night in Berawa, Pererenan, or Echo Beach — you do not need a scavenger hunt for a bottle shop. Send a pin. Made Hendrik confirms what is cold, then we talk delivery.",
        ],
      },
      {
        heading: "Who this Canggu delivery is for",
        paragraphs: [
          "This page is for people who searched alcohol near me or alcohol delivery Canggu because the villa has glasses and no drinks. It is also for groups who want a box of Singaraja or Bintang without paying beach-club prices.",
          "It is not a bartender-for-hire page and it is not a promise that a rider is waiting at 3am. Chat first.",
        ],
        list: [
          "Villa groups in Canggu, Berawa, Pererenan, and nearby Echo Beach",
          "Tourists who landed without a local contact",
          "Neighbors in inland Badung who already buy at neighborhood rates",
        ],
      },
      {
        heading: "Starter prices for a Canggu villa fridge",
        paragraphs: [
          "Prices below are the same listed shop prices as the homepage. Stock moves. WhatsApp us before you count on a flavour or a box. For a dated Bintang-box check against public 24/7 pages, use the beer prices guide.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "How much is a beer in Bali?",
        },
      },
      {
        heading: "How to book alcohol delivery in Canggu",
        paragraphs: [
          "Open the MadeBrings shop, note the bottles you want, then tap Order now. In WhatsApp, send: villa name or Google pin, the list, and cash or bank transfer. We confirm stock, the delivery cost for that pin, and a time that is actually possible today.",
          "If you also need ice, water, cola, or an ice box, add them in the same chat so one rider can carry the run.",
        ],
        link: {
          href: "/",
          label: "Open the alcohol delivery booking page",
        },
      },
      {
        heading: "Canggu, Seminyak, or Kuta?",
        paragraphs: [
          "Canggu is the usual tourist search. If you are closer to Kerobokan or the Seminyak villas, use the Seminyak beer delivery note. If you just landed near the airport, use the Kuta page.",
        ],
        link: {
          href: "/blog/beer-delivery-seminyak",
          label: "Beer delivery in Seminyak and Kerobokan",
        },
      },
      {
        heading: "Need a shop you can actually find?",
        paragraphs: [
          "If the query was where to buy beer in Canggu rather than delivery, start with the bottle-shop note. Abianbase is inland. WhatsApp still beats wandering Batu Bolong at dusk.",
        ],
        link: {
          href: "/blog/where-to-buy-beer-canggu",
          label: "Where to buy beer in Canggu",
        },
      },
    ],
  },
  {
    slug: "where-to-buy-beer-canggu",
    intent: "commercial",
    query: "where to buy beer in Canggu",
    bookingHref: "/",
    priceProductIds: [
      "singaraja-pilsner-330",
      "bintang-330",
      "bintang-330-6pack",
      "bintang-beer-box",
      "coca-cola-original-250",
      "ice-bag-4kg",
    ],
    inclusions: [
      "WhatsApp confirmation of cold beer before anyone leaves Abianbase",
      "Listed Singaraja, Bintang, six-packs, and boxes at neighborhood shelf prices",
      "Drop-off at Canggu, Berawa, Pererenan, or Echo Beach when Made confirms the pin",
      "Mixers, ice, and water in the same chat as the beer",
      "Cash or bank transfer; 21+",
    ],
    answer:
      "Tourists who search where to buy beer in Canggu, buy beer Canggu, or alcohol near me in Berawa and Pererenan usually get 24/7 warehouse ads and beach-club bottle lists. MadeBrings is a family shop in Abianbase, Badung, owned by Made Hendrik — inland of Canggu, not a Batu Bolong storefront. WhatsApp a villa name or map pin in Canggu, Berawa, Pererenan, or Echo Beach with the drinks you want and cash or bank transfer. Listed neighborhood prices are Singaraja pilsner from Rp 22.000 a 330ml bottle, Bintang from Rp 35.000, a Bintang six-pack at Rp 200.000, a Bintang box at Rp 595.000, Coca-Cola 250ml from Rp 9.000, and a 4kg ice bag at Rp 25.000. This is not a 24-hour shop you walk into after midnight. Stock is confirmed in chat before a rider leaves Abianbase. You must be 21 or older. Delivery cost depends on the pin and is agreed on WhatsApp.",
    faqs: [
      {
        question: "Where can I buy beer in Canggu if I do not know the area?",
        answer:
          "You do not need to hunt Batu Bolong. WhatsApp MadeBrings in Abianbase with a villa pin in Canggu, Berawa, or Pererenan. We confirm stock, then arrange delivery. 21+.",
      },
      {
        question: "Is MadeBrings a walk-in bottle shop on Canggu beach?",
        answer:
          "No. The shop is in Abianbase, inland Badung. Neighbors can visit. Tourists in Canggu usually send a pin and we bring the beer. We are not a 24-hour Batu Bolong warehouse.",
      },
      {
        question: "How much is beer if I buy from MadeBrings for a Canggu villa?",
        answer:
          "Singaraja 330ml is listed at Rp 22.000, Bintang 330ml at Rp 35.000, a six-pack at Rp 200.000, and a Bintang box at Rp 595.000. Ice is Rp 25.000 per 4kg. Delivery cost is extra and depends on the pin.",
      },
      {
        question: "Can I get beer the same day in Berawa or Pererenan?",
        answer:
          "Often yes, when Made confirms the run. Chat early with the pin. We do not publish a 30-minute SLA or overnight hours.",
      },
    ],
    title: "Where to buy beer in Canggu: a family shop that delivers",
    description:
      "Where to buy beer in Canggu without wandering Batu Bolong. MadeBrings in Abianbase WhatsApps Bintang, Singaraja, mixers, and ice to Berawa and Pererenan villas. 21+.",
    excerpt:
      "Lost in Canggu and the villa fridge is empty? WhatsApp MadeBrings in Abianbase — neighborhood beer prices, delivery to Berawa, Pererenan, and Echo Beach.",
    keywords: [
      "where to buy beer in Canggu",
      "buy beer Canggu",
      "bottle shop Canggu",
      "beer shop Canggu",
      "alcohol near me Canggu",
      "Berawa beer shop",
      "Pererenan bottle shop",
      "Echo Beach beer delivery",
      "Canggu liquor store",
      "where to buy Bintang Canggu",
    ],
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1436076863939-06870fe779c2"),
    heroAlt: "Cold beer bottles on a wooden table — the Canggu villa restock tourists look for",
    sections: [
      {
        paragraphs: [
          "“Where to buy beer in Canggu” is a tourist map query. People land, open Maps, and type alcohol near me. The results are 24/7 warehouses and beach-club lists. MadeBrings is the neighborhood option: a family shop in Abianbase that WhatsApps cold beer to the villa instead of sending you down Batu Bolong at dusk.",
          "This page answers the shop-hunt query. The booking page is still the homepage. Chat first so stock is real.",
        ],
        link: {
          href: "/",
          label: "Book Canggu beer delivery on the money page",
        },
      },
      {
        heading: "You do not need a Canggu storefront",
        paragraphs: [
          "Abianbase is inland of Canggu, in Mengwi, Badung. Neighbors already know the shop. If you are in Berawa, Pererenan, Echo Beach, or a Canggu villa, send a pin. Walking the beach road looking for a bottle shop wastes the first evening.",
        ],
        list: [
          "Villa groups who searched alcohol near me Canggu",
          "First-night stays in Berawa, Pererenan, and Echo Beach",
          "People who want listed neighborhood prices, not a beach-club mark-up",
        ],
      },
      {
        heading: "Listed beer prices for a Canggu villa",
        paragraphs: [
          "Same numbers as the shop. A six-pack or a box is the usual first-night order. Add ice so it is actually cold.",
        ],
        list: [
          "Singaraja pilsner 330ml — Rp 22.000",
          "Bintang 330ml — Rp 35.000",
          "Bintang six-pack — Rp 200.000",
          "Bintang box — Rp 595.000",
          "Coca-Cola 250ml — Rp 9.000",
          "4kg ice bag — Rp 25.000",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Dated public Bintang pack table",
        },
      },
      {
        heading: "How to buy without knowing the area",
        paragraphs: [
          "Open the shop, note the bottles, tap Order now. In WhatsApp send: villa name or Google pin, the list, cash or bank transfer. Made Hendrik confirms what is cold, the delivery cost for that pin, and whether a rider can come today. 21+ only.",
        ],
        link: {
          href: "/blog/alcohol-delivery-canggu",
          label: "Full Canggu alcohol delivery guide",
        },
      },
    ],
  },
  {
    slug: "beer-delivery-seminyak",
    intent: "commercial",
    query: "beer delivery Seminyak",
    bookingHref: "/",
    priceProductIds: [
      "bintang-330",
      "bintang-330-6pack",
      "bintang-beer-box",
      "san-miguel-light-330-6pack",
      "coca-cola-original-250",
      "ice-bag-4kg",
    ],
    inclusions: [
      "Listed beer, cider, and ready-to-drink cans at neighborhood shelf prices",
      "Mixers, ice, and water for a Seminyak or Kerobokan villa fridge",
      "WhatsApp confirmation of stock and of the delivery cost to your pin",
      "Cash or bank transfer — no website trolley",
    ],
    answer:
      "MadeBrings does beer delivery to Seminyak and Kerobokan from a family shop in Abianbase, Badung. If you searched alcohol delivery Seminyak or beer near me after a night out, WhatsApp Made Hendrik with the villa name, a map pin, the beers you want, and cash or bank transfer. Listed prices include Bintang 330ml at Rp 35.000, a six-pack at Rp 200.000, a Bintang box at Rp 595.000, San Miguel Light six-pack at Rp 200.000, Coca-Cola 250ml from Rp 9.000, and a 4kg ice bag at Rp 25.000. Singaraja pilsner starts at Rp 22.000 if you want the local bottle neighbors actually drink. We are not a 24/7 Seminyak warehouse and we do not hide a beach-club mark-up in the price. Stock is checked in the chat. You must be 21 or older. Delivery is arranged when the pin and the cooler both work.",
    faqs: [
      {
        question: "Do you deliver beer to Seminyak and Kerobokan?",
        answer:
          "Yes. Send the villa name or a map pin on WhatsApp. MadeBrings is inland in Abianbase; we confirm whether that Seminyak or Kerobokan run is possible today before anyone leaves.",
      },
      {
        question: "How much is a Bintang delivery in Seminyak?",
        answer:
          "A single Bintang 330ml is listed at Rp 35.000, a six-pack at Rp 200.000, and a box at Rp 595.000. Ice is extra at Rp 25.000 per 4kg. Delivery cost is quoted in the chat for your pin.",
      },
      {
        question: "Can I order mixers and ice with the beer?",
        answer:
          "Yes. Cola, Sprite, tonic, Red Bull, Aqua, snacks, and ice bags sit on the same shelf. Add them so the villa fridge is not only beer.",
      },
      {
        question: "Why not just walk to a Seminyak mini mart?",
        answer:
          "You can. Mini mart mark-up is often the reason groups message us. We sell at neighborhood prices from Abianbase. Chat for stock; we will not pretend a box is cold if it is not.",
      },
    ],
    title: "Beer delivery in Seminyak: restock the villa without beach-club prices",
    description:
      "Beer delivery in Seminyak and Kerobokan from MadeBrings. Bintang, Singaraja, mixers, and ice via WhatsApp. Neighborhood prices, cash or transfer, 21+.",
    excerpt:
      "Seminyak villa empty at 6pm? Order Bintang, mixers, and ice from MadeBrings in Abianbase — a family shop, not a beach-club list.",
    keywords: [
      "beer delivery Seminyak",
      "alcohol delivery Seminyak",
      "Bintang delivery Seminyak",
      "Kerobokan alcohol delivery",
      "villa beer delivery Bali",
      "cheap beer delivery Bali",
      "Seminyak bottle shop",
      "alcohol near me Seminyak",
    ],
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1436076863939-06870fe779c2"),
    heroAlt: "Cold beer bottles on a table, the kind of villa restock Seminyak groups actually need",
    sections: [
      {
        paragraphs: [
          "Seminyak is easy to drink in and expensive to shop in. Beer delivery Seminyak searches usually hit the same 24/7 spirit catalogs. This page is for the other job: filling a villa fridge with Bintang, Singaraja, mixers, and ice at neighborhood prices.",
          "MadeBrings sits in Abianbase, inland of Kerobokan. That is close enough for a planned villa run, and far enough from beach-club shelves that the listed prices still look like a local shop.",
        ],
      },
      {
        heading: "What to put in a Seminyak villa order",
        paragraphs: [
          "A typical first-night chat is a Bintang six-pack or box, cola, ice, and water. Smirnoff Ice is on the ready-to-drink shelf if the table wants cans that do not need a mixer. Ask on WhatsApp if you need a spirit bottle — the liquor shelf is short and is not fully listed online.",
        ],
        list: [
          "Bintang or Singaraja in singles, six-packs, or a box",
          "Coca-Cola, Sprite, or tonic",
          "4kg ice, or the 3-day ice-box rental if the villa esky is missing",
          "A box of Aqua so the table is not only alcohol",
        ],
        link: {
          href: "/shop/ice-water",
          label: "Add ice, water, or an ice box",
        },
      },
      {
        heading: "How to order beer delivery in Seminyak",
        paragraphs: [
          "Browse the shop, then WhatsApp Made with the list and a pin. We confirm stock, the delivery cost to that Seminyak or Kerobokan address, and payment — cash or bank transfer. No trolley, no surprise checkout.",
        ],
        link: {
          href: "/",
          label: "Book beer delivery on the MadeBrings money page",
        },
      },
      {
        heading: "Nearby areas we also run",
        paragraphs: [
          "If you are actually in Canggu, use the Canggu alcohol delivery guide. If you just landed and are in Kuta or Legian, use the Kuta page. Ubud and Tanah Lot runs are possible when the chat says so — those pins are farther.",
        ],
        link: {
          href: "/blog/alcohol-delivery-canggu",
          label: "Alcohol delivery in Canggu",
        },
      },
    ],
  },
  {
    slug: "alcohol-delivery-kuta",
    intent: "commercial",
    query: "alcohol delivery Kuta",
    bookingHref: "/",
    priceProductIds: [
      "bintang-330-6pack",
      "smirnoff-ice-275-6pack",
      "coca-cola-original-250",
      "aqua-mineral-600-box",
      "ice-bag-4kg",
    ],
    inclusions: [
      "WhatsApp order after you land — villa or hotel name plus a pin",
      "Beer, Smirnoff Ice, mixers, water, and ice from the listed Abianbase shop",
      "Delivery to Kuta, Legian, and nearby south-Bali stays when Made confirms the run",
      "Cash or bank transfer; 21+ only",
    ],
    answer:
      "MadeBrings can arrange alcohol delivery in Kuta and Legian from the family shop in Abianbase, Badung. The useful search is not a 24/7 Kuta warehouse — it is a cold six-pack, ice, and water after a long flight when you do not know which mini mart to trust. WhatsApp Made Hendrik with the hotel or villa name, a map pin, Bintang or Smirnoff Ice, and cash or bank transfer. Listed prices include a Bintang six-pack at Rp 200.000, Smirnoff Ice six-pack at Rp 200.000, Coca-Cola 250ml from Rp 9.000, a 24-pack of Aqua 600ml at Rp 65.000, and a 4kg ice bag at Rp 25.000. We confirm stock before a rider leaves. We do not promise airport-lounge speed or overnight hours. You must be 21 or older. If you are continuing to Canggu or Seminyak the next day, order the villa restock for that pin instead.",
    faqs: [
      {
        question: "Can I get alcohol delivered in Kuta after I land?",
        answer:
          "Often yes, if Made confirms stock and the pin. Send the hotel or villa name on WhatsApp. We are based in Abianbase, not in the airport, so this is a planned drop-off, not a 20-minute guarantee.",
      },
      {
        question: "What should I order for a first night in Kuta?",
        answer:
          "A Bintang or Smirnoff Ice six-pack, a bag of ice, and drinking water covers most arrival nights. Add cola if you already have a bottle of spirits in the suitcase.",
      },
      {
        question: "Do you deliver to Legian as well as Kuta?",
        answer:
          "Yes, when the chat confirms the run. Treat Legian like Kuta: send a pin, wait for stock confirmation, then pay cash or transfer.",
      },
      {
        question: "Is MadeBrings cheaper than airport or hotel mini bars?",
        answer:
          "Our listed prices are neighborhood shop prices from Abianbase — Singaraja from Rp 22.000, Bintang from Rp 35.000. Hotel mini bars and many Kuta convenience shelves are higher. We still confirm stock; we do not invent a discount that is not on the site.",
      },
    ],
    title: "Alcohol delivery in Kuta: cold beer after you land",
    description:
      "Alcohol delivery in Kuta and Legian from MadeBrings in Abianbase. WhatsApp for Bintang, Smirnoff Ice, mixers, ice, and water. Neighborhood prices, 21+.",
    excerpt:
      "Just landed in Kuta and the mini bar looks painful? Chat MadeBrings for a six-pack, ice, and water at neighborhood prices.",
    keywords: [
      "alcohol delivery Kuta",
      "beer delivery Kuta",
      "alcohol delivery Legian",
      "Bintang delivery Kuta",
      "airport alcohol delivery Bali",
      "Kuta villa drinks",
      "alcohol near me Kuta",
      "beer delivery Bali airport",
    ],
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1507525428034-b723cf961d3e"),
    heroAlt: "Kuta shoreline light — arrival days when a villa fridge still needs a six-pack and ice",
    sections: [
      {
        paragraphs: [
          "Kuta is where many Bali trips actually start: a hotel near the airport, a first night, an empty fridge. Alcohol delivery Kuta should mean a six-pack, ice, and water — not a scavenger hunt down Jalan Legian with luggage.",
          "MadeBrings is not a Kuta storefront. We are a family shop in Abianbase. That still works for a planned drop-off if you WhatsApp the pin and wait for Made to confirm stock.",
        ],
      },
      {
        heading: "A simple Kuta arrival order",
        paragraphs: [
          "Keep the first chat short. Six beers or Ice, one ice bag, one Aqua box. Add cola only if you already have spirits. You can restock properly once you know whether tomorrow is Canggu, Seminyak, or Ubud.",
        ],
        list: [
          "Bintang six-pack (Rp 200.000 listed) or Smirnoff Ice six-pack (Rp 200.000 listed)",
          "4kg ice bag (Rp 25.000 listed)",
          "Aqua 600ml box of 24 (Rp 65.000 listed)",
        ],
        link: {
          href: "/shop",
          label: "See the full MadeBrings shop",
        },
      },
      {
        heading: "How to book from Kuta or Legian",
        paragraphs: [
          "Tap Order now on the homepage, send the hotel or villa name, and list the items. We reply with what is actually in the cooler, the delivery cost for that pin, and cash or transfer details. Must be 21 or older.",
        ],
        link: {
          href: "/",
          label: "Book alcohol delivery on the money page",
        },
      },
      {
        heading: "Flying on to Canggu or Ubud?",
        paragraphs: [
          "If the Kuta night is only a landing pad, order a small run now and a larger villa restock for the next pin. Canggu has its own delivery guide. Ubud and Tanah Lot are farther; those runs only happen when WhatsApp says they can.",
        ],
        link: {
          href: "/blog/alcohol-delivery-canggu",
          label: "Plan the Canggu villa restock",
        },
      },
    ],
  },
  {
    slug: "alcohol-delivery-ubud-tanah-lot",
    intent: "commercial",
    query: "alcohol delivery Ubud",
    bookingHref: "/",
    priceProductIds: [
      "bintang-330-6pack",
      "singaraja-pilsner-330",
      "ice-bag-4kg",
      "aqua-mineral-600-box",
      "rent-ice-box-3-days",
    ],
    inclusions: [
      "WhatsApp confirmation before anyone rides inland or west to your pin",
      "Beer, mixers, ice, and water from the listed Abianbase shop",
      "Delivery to Ubud-area and Tanah Lot-area villas when Made says the distance works today",
      "Cash or bank transfer, 21+",
    ],
    answer:
      "MadeBrings can arrange alcohol delivery to Ubud and Tanah Lot from the family shop in Abianbase, Badung. These pins are farther than Canggu or Seminyak, so the honest offer is a planned villa restock, not a 20-minute scooter. WhatsApp Made Hendrik with the villa name, a map pin, beer or Ice, ice bags, and water, plus cash or bank transfer. Listed prices still apply: Singaraja from Rp 22.000, a Bintang six-pack at Rp 200.000, a 4kg ice bag at Rp 25.000, Aqua 24×600ml at Rp 65.000, and a 3-day ice-box rental at Rp 150.000. We confirm stock and whether that inland or west-coast run is possible today. We do not claim 24/7 Ubud coverage. You must be 21 or older. If you are actually staying in Canggu or Seminyak, use those closer guides instead.",
    faqs: [
      {
        question: "Do you deliver alcohol to Ubud?",
        answer:
          "When WhatsApp confirms the pin and the stock. Ubud is farther from Abianbase than Canggu. Treat it as a planned drop-off, not an instant app.",
      },
      {
        question: "Can you deliver toward Tanah Lot?",
        answer:
          "Yes, for villas and homes around Tanah Lot when Made agrees the run. Send the pin after sunset plans are set so ice still makes sense.",
      },
      {
        question: "Why is this slower than Canggu delivery?",
        answer:
          "Distance. Abianbase sits in inland Badung. Canggu and Seminyak are the short tourist hops. Ubud and Tanah Lot need a clearer window and a confirmed fee in the chat.",
      },
      {
        question: "What should an Ubud villa order?",
        answer:
          "A six-pack or a Singaraja run, ice, and water. Add the 3-day ice box if the villa has no esky. Ask on WhatsApp if you need a licensed arak bottle — that shelf is short.",
      },
    ],
    title: "Alcohol delivery in Ubud and Tanah Lot: planned villa restocks",
    description:
      "Alcohol delivery to Ubud and Tanah Lot from MadeBrings in Abianbase. WhatsApp for beer, ice, and water. Farther pins, neighborhood prices, 21+. Not 24/7.",
    excerpt:
      "Staying in Ubud or near Tanah Lot? Chat MadeBrings for a planned beer, ice, and water drop from Abianbase — farther than Canggu, still neighborhood prices.",
    keywords: [
      "alcohol delivery Ubud",
      "alcohol delivery Tanah Lot",
      "beer delivery Ubud",
      "Tanah Lot drinks delivery",
      "Ubud villa alcohol",
      "Mengwi alcohol delivery",
      "Abianbase beer delivery",
      "jasa antar alkohol Ubud",
    ],
    datePublished: "2026-11-17",
    dateModified: "2026-11-17",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1537996194471-e657df975ab4"),
    heroAlt: "Temple gates and tropical trees inland of Bali — the Ubud and Tanah Lot kind of stay",
    sections: [
      {
        paragraphs: [
          "Ubud and Tanah Lot are the searches people type when the villa is not in Canggu. Alcohol delivery Ubud is a real need; it is also a longer ride from Abianbase. This page tells the truth about that distance and still offers the same listed beer, ice, and water prices.",
          "Tanah Lot evenings empty a fridge fast. If you want ice that still exists after sunset, order earlier in the day and let Made confirm the west-coast pin.",
        ],
      },
      {
        heading: "Ubud: planned, not instant",
        paragraphs: [
          "Send the villa name in Ubud, Nyuh Kuning, or nearby Gianyar only if you can wait for a confirmed window. We will not publish a fake 30-minute Ubud SLA. If the cooler is short that day, we say so.",
        ],
        link: {
          href: "/shop/beer-cider",
          label: "See listed beer and cider prices",
        },
      },
      {
        heading: "Tanah Lot and west-coast villas",
        paragraphs: [
          "Pins toward Tanah Lot, Kediri, and that stretch of Tabanan work when the chat agrees. Combine beer with ice bags or the 3-day ice-box rental so the sunset table is not warm cans.",
        ],
        link: {
          href: "/shop/ice-water",
          label: "Add ice, water, or an ice box",
        },
      },
      {
        heading: "How to book from Ubud or Tanah Lot",
        paragraphs: [
          "Use the money page, tap Order now, and write the area in the first message. Made replies with stock, whether the distance works today, and cash or transfer. 21+ only. Tanah Lot sunset stays have a dedicated delivery note.",
        ],
        link: {
          href: "/blog/alcohol-delivery-tanah-lot",
          label: "Alcohol delivery to Tanah Lot",
        },
      },
      {
        heading: "Closer stays",
        paragraphs: [
          "If you are actually in Canggu, Seminyak, or Kuta, those guides are the better match. The comparison page explains when a 24/7 warehouse is the better tool than a family shop.",
        ],
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "Neighborhood shop vs 24/7 alcohol delivery",
        },
      },
    ],
  },
  {
    slug: "mixer-delivery-bali",
    intent: "commercial",
    query: "mixer delivery Bali",
    bookingHref: "/",
    priceProductIds: [
      "coca-cola-original-250",
      "coca-cola-original-box",
      "sprite-250",
      "schweppes-tonic-250",
      "red-bull-can",
      "limes-x3",
      "ice-bag-4kg",
    ],
    inclusions: [
      "Listed cola, Sprite, tonic, ginger ale, Red Bull, and limes from the Abianbase mixer shelf",
      "Mixer can boxes at the same neighborhood rate as the singles",
      "Ice bags in the same WhatsApp run so the cans stay cold",
      "Delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot after Made confirms the pin",
      "Cash or bank transfer; 21+ if alcohol is on the same order",
    ],
    answer:
      "MadeBrings delivers mixers with the beer from a family shop in Abianbase, Badung, owned by Made Hendrik. People who search mixer delivery Bali, Coca-Cola delivery Canggu, or villa drinks delivery usually already have a bottle in the suitcase and need cola, tonic, Sprite, ginger ale, Red Bull, limes, and ice. Listed prices are Coca-Cola Original 250ml from Rp 9.000, Sprite 250ml from Rp 9.000, Schweppes tonic 250ml at Rp 12.000, Red Bull at Rp 25.000, three limes at Rp 12.000, mixer can boxes at Rp 200.000, and a 4kg ice bag at Rp 25.000. WhatsApp a villa pin in Canggu, Seminyak, Kuta, Ubud, or Tanah Lot plus cash or bank transfer. Stock is confirmed before a rider leaves. This is not a 24/7 warehouse. You must be 21 or older to add alcohol on the same run.",
    faqs: [
      {
        question: "Do you deliver Coca-Cola and tonic to Canggu villas?",
        answer:
          "Yes. Coca-Cola Original 250ml is listed from Rp 9.000, tonic 250ml at Rp 12.000, and can boxes at Rp 200.000. Send the villa pin on WhatsApp with ice if you want the cans cold.",
      },
      {
        question: "Can I order mixers without beer?",
        answer:
          "Yes. Mixers, water, ice, and snacks are on the shop. If the order is only soft drinks, we still confirm stock. Add beer or Ice in the same chat if you want alcohol — 21+.",
      },
      {
        question: "What mixers should I add to a villa spirits bottle?",
        answer:
          "Cola or Coke Zero for rum or whisky, tonic and limes for gin, ginger ale for dark spirits, Red Bull if that is the table. Ice last so it does not melt in the box.",
      },
      {
        question: "Are mixer prices beach-club prices?",
        answer:
          "No. These are neighborhood shelf prices from Abianbase. We do not invent a cheapest-in-Bali badge. Chat for stock; boxes move.",
      },
    ],
    title: "Mixer delivery in Bali: cola, tonic, and ice for the villa bar",
    description:
      "Mixer delivery in Canggu and Bali from MadeBrings. Coca-Cola from Rp 9.000, tonic Rp 12.000, mixer boxes Rp 200.000, ice Rp 25.000. WhatsApp a villa pin. 21+ with alcohol.",
    excerpt:
      "Duty-free bottle, empty fridge? Order cola, tonic, Sprite, limes, and ice from MadeBrings in Abianbase — neighborhood mixer prices, same WhatsApp as the beer.",
    keywords: [
      "mixer delivery Bali",
      "Coca-Cola delivery Canggu",
      "tonic delivery Bali",
      "villa mixer delivery",
      "cola delivery Bali",
      "Sprite delivery Canggu",
      "Red Bull delivery Bali",
      "villa drinks delivery Bali",
    ],
    datePublished: "2026-12-15",
    dateModified: "2026-12-29",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1551024709-8f23befc6f87"),
    heroAlt: "Citrus and mixer cans on a table — the villa bar restock after a duty-free bottle",
    sections: [
      {
        paragraphs: [
          "Mixer delivery Bali is the query after a suitcase bottle meets an empty villa fridge. 24/7 catalogs bury cola under whisky. MadeBrings keeps Coca-Cola, Sprite, tonic, ginger ale, Red Bull, limes, and ice on a listed neighborhood shelf in Abianbase.",
          "This page is the mixer-only booking note. The homepage still takes the WhatsApp order. Chat first so the cans are actually here.",
        ],
        link: {
          href: "/",
          label: "Book mixer delivery on the money page",
        },
      },
      {
        heading: "Listed mixer prices",
        paragraphs: [
          "Same numbers as the shop. A can box is the usual villa order. Singles are useful if you only need a round tonight.",
        ],
        list: [
          "Coca-Cola Original 250ml — Rp 9.000",
          "Sprite 250ml — Rp 9.000",
          "Schweppes tonic 250ml — Rp 12.000",
          "Red Bull — Rp 25.000",
          "Limes × 3 — Rp 12.000",
          "Mixer can box — Rp 200.000",
          "4kg ice bag — Rp 25.000",
        ],
        link: {
          href: "/shop/mixers",
          label: "Open the mixer shelf",
        },
      },
      {
        heading: "How to restock a villa bar",
        paragraphs: [
          "Browse mixers, add ice, then tap Order now. Send the villa pin, the cans you want, and cash or bank transfer. If you also need Bintang or Smirnoff Ice, put them in the same chat so one rider can carry the run.",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "See listed beer prices if you are adding alcohol",
        },
      },
      {
        heading: "Canggu, Seminyak, or Kuta?",
        paragraphs: [
          "Mixers follow the same pins as the beer guides. Canggu and Seminyak are the usual tourist hops from Abianbase. Kuta is an arrival six-pack plus cola. Ubud and Tanah Lot are planned restocks.",
        ],
        link: {
          href: "/blog/alcohol-delivery-canggu",
          label: "Alcohol delivery in Canggu",
        },
      },
    ],
  },
  {
    slug: "ice-box-rental-canggu",
    intent: "commercial",
    query: "esky rental Canggu",
    bookingHref: "/",
    priceProductIds: [
      "rent-ice-box-3-days",
      "ice-bag-4kg",
      "aqua-mineral-600-box",
      "bintang-330-6pack",
      "coca-cola-original-250",
    ],
    inclusions: [
      "A 3-day hard ice-box rental listed at Rp 150.000 — ice sold separately",
      "4kg ice bags packed last so the box is actually cold on arrival",
      "Beer, mixers, and Aqua in the same WhatsApp run from Abianbase",
      "Drop-off in Canggu, Seminyak, Kuta, Ubud, and Tanah Lot after Made confirms the pin",
      "A collection time agreed in the chat — not a silent dump-and-forget",
    ],
    answer:
      "MadeBrings rents a hard ice box for three days at Rp 150.000 from the family shop in Abianbase, Badung, owned by Made Hendrik. Tourists who search esky rental Canggu, ice box rental Bali, or cooler box villa usually need somewhere to keep beer cold when the villa freezer is tiny. Ice is sold separately: a 4kg bag is listed at Rp 25.000. Add Aqua 24x600ml at Rp 65.000 and a Bintang six-pack at Rp 200.000 in the same WhatsApp order so one rider drops the box, the bags, and the drinks. We run to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot after Made confirms the pin. This is not a 24/7 warehouse and we do not publish a 30-minute SLA. Say when the box should be collected. Pay cash or bank transfer. You must be 21 or older if the order includes alcohol.",
    faqs: [
      {
        question: "How much is ice box rental in Canggu from MadeBrings?",
        answer:
          "The 3-day ice-box rental is listed at Rp 150.000. Ice is extra: a 4kg bag is Rp 25.000. Delivery cost for your villa pin is confirmed on WhatsApp.",
      },
      {
        question: "Does the esky come with ice?",
        answer:
          "No. Order 4kg bags in the same chat. We pack ice last. If you are in Ubud or Tanah Lot, say so early so the bag is not a melted errand.",
      },
      {
        question: "Can I add beer and cola to the ice-box run?",
        answer:
          "Yes. That is the usual villa order. A Bintang six-pack is listed at Rp 200.000. You must be 21 or older for alcohol.",
      },
      {
        question: "When do you collect the ice box?",
        answer:
          "Tell Made the pickup day in the first WhatsApp. We do not invent a silent 24/7 collection window. If the dates slip, chat before the three days end.",
      },
    ],
    title: "Esky rental in Canggu: 3-day ice box with beer and bags",
    description:
      "Ice box rental in Canggu and Bali from MadeBrings. 3-day esky Rp 150.000, 4kg ice Rp 25.000, plus beer and water on the same WhatsApp order. 21+.",
    excerpt:
      "Villa freezer too small? Rent a 3-day ice box from MadeBrings in Abianbase and add ice bags, Aqua, and a Bintang six-pack in the same chat.",
    keywords: [
      "esky rental Canggu",
      "ice box rental Bali",
      "ice box rental Canggu",
      "cooler box rental Bali",
      "cooler box villa Canggu",
      "rent ice box Canggu",
      "ice delivery Canggu",
      "villa esky Bali",
    ],
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1621263764928-df1444c5e859"),
    heroAlt: "Ice and a cooler box ready for a Canggu villa drinks run",
    sections: [
      {
        paragraphs: [
          "Esky rental Canggu is a villa query, not a beach-club query. Groups land with a crate of Bintang and a freezer the size of a shoebox. MadeBrings keeps a 3-day ice box on the same Abianbase shelf as 4kg ice bags, Aqua, and beer.",
          "This page is the rental booking note. The homepage still takes the WhatsApp order. Chat first so the box is actually free those three days.",
        ],
        link: {
          href: "/",
          label: "Book the ice box on the money page",
        },
      },
      {
        heading: "What to order with the ice box",
        paragraphs: [
          "The box without ice is just plastic. A useful first chat is the rental, two ice bags, drinking water, and either a Bintang six-pack or cola if you already have a bottle in the suitcase.",
        ],
        list: [
          "3-day ice-box rental — Rp 150.000 listed, ice extra",
          "4kg ice bag — Rp 25.000 listed",
          "Aqua 24 × 600ml — Rp 65.000 listed",
          "Bintang six-pack — Rp 200.000 listed",
        ],
        link: {
          href: "/shop/ice-water",
          label: "Open the ice, water, and esky shelf",
        },
      },
      {
        heading: "How to rent and return",
        paragraphs: [
          "Tap Order now. Write “ice box” plus the villa pin and the day you need it dropped. Made confirms stock, the delivery cost, and when we should collect it. Keep the box out of the sun. If something cracks, say so in the chat before the pickup.",
        ],
        link: {
          href: "/blog/ice-delivery-bali",
          label: "Ice bags and mixer runs without a rental box",
        },
      },
    ],
  },
  {
    slug: "villa-fridge-restock-bali",
    intent: "commercial",
    query: "villa drinks delivery Bali",
    bookingHref: "/",
    priceProductIds: [
      "singaraja-pilsner-330",
      "bintang-330-6pack",
      "smirnoff-ice-275-6pack",
      "coca-cola-original-box",
      "ice-bag-4kg",
      "aqua-mineral-600-box",
      "rent-ice-box-3-days",
    ],
    inclusions: [
      "One WhatsApp list for beer, mixers, ice, water, and snacks from the listed Abianbase shop",
      "Stock confirmed before a rider leaves — no surprise empty flavours",
      "Delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot when the pin works today",
      "Cash or bank transfer after confirmation",
      "A 3-day ice box you can add if the villa freezer is tiny",
    ],
    answer:
      "MadeBrings restocks villa fridges from a family shop in Abianbase, Badung, owned by Made Hendrik. People who search villa drinks delivery Bali, villa fridge restock Canggu, or party drinks Seminyak usually want one WhatsApp order: beer, mixers, ice, and water. Listed starter prices are Singaraja from Rp 22.000, Bintang from Rp 35.000, a Bintang six-pack at Rp 200.000, Coca-Cola from Rp 9.000, a 4kg ice bag at Rp 25.000, and Aqua 24x600ml at Rp 65.000. Send a villa pin in Canggu, Seminyak, Kuta, Ubud, or Tanah Lot plus cash or bank transfer. Stock is confirmed before a rider leaves. We do not claim overnight hours or a 30-minute window. Add the 3-day ice box at Rp 150.000 if the freezer is tiny. Chat first so the list is real. You must be 21 or older.",
    faqs: [
      {
        question: "What should I order for a Canggu villa fridge?",
        answer:
          "A working first list is a Bintang or Singaraja six-pack, one mixer can box or cola, two 4kg ice bags, and a box of Aqua. Add the 3-day ice box if the freezer is small. Chat the villa pin first.",
      },
      {
        question: "Can you restock for a villa party the same day?",
        answer:
          "Sometimes. We confirm stock and whether a rider can come today. We do not publish a 30-minute SLA. Evening parties in Canggu or Seminyak should chat in the morning.",
      },
      {
        question: "Do I need a 24/7 warehouse for a villa restock?",
        answer:
          "Only if you need overnight spirits. For beer, ice, and mixers at neighborhood prices, WhatsApp MadeBrings. The comparison page explains the split.",
      },
      {
        question: "How do I pay for a villa drinks delivery?",
        answer:
          "Cash or bank transfer after we confirm the list. There is no trolley checkout. 21+ only if the order includes alcohol.",
      },
    ],
    title: "Villa fridge restock in Bali: beer, mixers, ice, one WhatsApp",
    description:
      "Villa drinks delivery in Canggu and Bali from MadeBrings. Restock beer, cola, ice, and water from Abianbase on WhatsApp. Neighborhood prices. 21+.",
    excerpt:
      "Empty villa fridge after landing? Chat MadeBrings for one restock: Bintang or Singaraja, mixers, ice bags, and Aqua — neighborhood prices, not a 24/7 warehouse.",
    keywords: [
      "villa drinks delivery Bali",
      "villa fridge restock Canggu",
      "villa party drinks Bali",
      "stock a villa fridge Bali",
      "beer delivery villa Canggu",
      "party drinks delivery Seminyak",
      "villa restock WhatsApp Bali",
      "drinks for villa Bali",
    ],
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1514362545857-3bc16c4c7d1b"),
    heroAlt: "Cold drinks on a villa table — the fridge restock tourists order after landing in Bali",
    sections: [
      {
        paragraphs: [
          "Villa drinks delivery Bali is the query after a late airport taxi and an empty fridge. 24/7 catalogs are built for overnight whisky. MadeBrings is built for the first-night restock: beer, cola, ice, water, and snacks from a family shop in Abianbase.",
          "Use this page as the shopping list. Use the homepage as the booking chat. Send the pin before you count on a flavour.",
        ],
        link: {
          href: "/",
          label: "Book the villa restock on the money page",
        },
      },
      {
        heading: "A first-night villa fridge list",
        paragraphs: [
          "You do not need every SKU. You need cold drinks tonight and water in the morning. Scale the list for the number of people staying, then WhatsApp it as one message.",
        ],
        list: [
          "Beer: Singaraja 330ml Rp 22.000 or Bintang six-pack Rp 200.000",
          "Mixers: Coca-Cola 250ml from Rp 9.000, or a can box at Rp 200.000",
          "Ice: 4kg bag Rp 25.000 — two bags if the fridge door stays open",
          "Water: Aqua 24 × 600ml Rp 65.000",
          "Optional: 3-day ice box Rp 150.000 if the freezer is tiny",
        ],
        link: {
          href: "/shop",
          label: "Browse the full Abianbase shelf",
        },
      },
      {
        heading: "Step-by-step: restock in four messages",
        paragraphs: [
          "This is the same method as the comparison page. It is a checklist, not a 30-minute promise.",
        ],
        list: [
          "1. Open the shop and write the list — six-pack, ice, water, mixers",
          "2. Tap Order now and paste the villa name or Google pin",
          "3. Wait for Made to confirm what is actually on the shelf today",
          "4. Pay cash or transfer, then stay at the villa for the drop",
        ],
        link: {
          href: "/compare/bali-alcohol-delivery",
          label: "Neighborhood shop vs 24/7 — who should restock you",
        },
      },
      {
        heading: "Canggu tonight, Ubud tomorrow?",
        paragraphs: [
          "Canggu, Berawa, Pererenan, and Seminyak are the usual same-day pins from Abianbase. Ubud and Tanah Lot are planned restocks. Kuta is an arrival six-pack plus ice. Area guides sit next to this list.",
        ],
        link: {
          href: "/blog/alcohol-delivery-canggu",
          label: "Alcohol delivery in Canggu",
        },
      },
    ],
  },
  {
    slug: "alcohol-delivery-tanah-lot",
    intent: "commercial",
    query: "alcohol delivery Tanah Lot",
    bookingHref: "/",
    priceProductIds: [
      "singaraja-pilsner-330",
      "bintang-330-6pack",
      "ice-bag-4kg",
      "aqua-mineral-600-box",
      "rent-ice-box-3-days",
    ],
    inclusions: [
      "Planned WhatsApp restock to villas around Tanah Lot after Made confirms the pin",
      "Listed neighborhood beer, ice, water, and a 3-day ice box from Abianbase",
      "Honest distance: farther west than Canggu — chat earlier so ice still holds",
      "Cash or bank transfer after confirmation",
      "21+ only",
    ],
    answer:
      "MadeBrings can arrange alcohol delivery to Tanah Lot from a family shop in Abianbase, Badung, owned by Made Hendrik. Tourists who search alcohol delivery Tanah Lot or beer after sunset at the temple usually need a planned villa restock, not a 20-minute scooter. WhatsApp the villa name or map pin, the drinks you want, ice, and cash or bank transfer. Listed prices stay the same: Singaraja from Rp 22.000, a Bintang six-pack at Rp 200.000, a 4kg ice bag at Rp 25.000, Aqua 24x600ml at Rp 65.000, and a 3-day ice box at Rp 150.000. Tanah Lot is farther west than Canggu. Chat earlier than a Berawa pin so ice is still ice after the run. This is not a 24-hour warehouse. Stock is confirmed before a rider leaves. You must be 21 or older.",
    faqs: [
      {
        question: "Do you deliver alcohol to Tanah Lot?",
        answer:
          "Yes, to villas and homes around Tanah Lot when Made agrees the pin. Chat earlier than a Canggu order so ice still holds after the west-coast run.",
      },
      {
        question: "How much is beer delivery to Tanah Lot?",
        answer:
          "Shelf prices are the same as Canggu: Singaraja 330ml Rp 22.000, Bintang six-pack Rp 200.000, ice 4kg Rp 25.000. Delivery cost is extra and quoted in WhatsApp.",
      },
      {
        question: "Can I order after sunset at the temple?",
        answer:
          "Sometimes, if stock and a rider are still possible. We do not claim 24/7 or a 30-minute SLA. Chat the pin as soon as you know the villa.",
      },
      {
        question: "Is Tanah Lot the same run as Canggu?",
        answer:
          "No. Canggu, Berawa, and Pererenan are the usual short tourist hops from Abianbase. Tanah Lot is farther west. Same listed prices, different timing.",
      },
    ],
    title: "Alcohol delivery to Tanah Lot: planned villa restock from Abianbase",
    description:
      "Alcohol delivery to Tanah Lot from MadeBrings in Abianbase. WhatsApp beer, ice, and water after sunset plans. Farther than Canggu, neighborhood prices, 21+.",
    excerpt:
      "Staying near Tanah Lot after sunset? Chat MadeBrings for a planned beer, ice, and water drop from Abianbase — farther than Canggu, same listed prices.",
    keywords: [
      "alcohol delivery Tanah Lot",
      "beer delivery Tanah Lot",
      "Tanah Lot villa drinks",
      "alcohol near Tanah Lot",
      "beer after Tanah Lot sunset",
      "Tabanan alcohol delivery",
      "villa restock Tanah Lot",
    ],
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readingMinutes: 5,
    heroImage: cdnImage("photo-1537996194471-e657df975ab4"),
    heroAlt: "Temple gates at dusk — the Tanah Lot stay that needs a planned villa drinks drop",
    sections: [
      {
        paragraphs: [
          "Alcohol delivery Tanah Lot is a sunset-villa query. People finish the temple photo, then remember the fridge is empty. 24/7 warehouses in Canggu do not magically sit on the west coast. MadeBrings is inland Badung: we will tell you honestly whether the pin works today.",
          "The booking page is still the homepage. This page is the distance note. Chat first.",
        ],
        link: {
          href: "/",
          label: "Book Tanah Lot delivery on the money page",
        },
      },
      {
        heading: "Listed prices — same shelf, longer road",
        paragraphs: [
          "We do not mark up Tanah Lot as a beach-club menu. Delivery cost is a separate WhatsApp quote because the run is farther than Berawa.",
        ],
        list: [
          "Singaraja 330ml — Rp 22.000",
          "Bintang six-pack — Rp 200.000",
          "4kg ice bag — Rp 25.000",
          "Aqua 24 × 600ml — Rp 65.000",
          "3-day ice box — Rp 150.000",
        ],
        link: {
          href: "/blog/beer-prices-bali",
          label: "Dated beer prices for the villa fridge",
        },
      },
      {
        heading: "How to book from Tanah Lot",
        paragraphs: [
          "Tap Order now. Write Tanah Lot plus the villa name or pin in the first message, with ice if you need it. Made replies with stock, whether the west-coast distance works today, and cash or transfer. 21+ only.",
        ],
        link: {
          href: "/blog/alcohol-delivery-ubud-tanah-lot",
          label: "Ubud restocks use the same planned-run note",
        },
      },
    ],
  },
  {
    slug: "party-drinks-delivery-bali",
    intent: "commercial",
    query: "party drinks delivery Bali",
    bookingHref: "/",
    priceProductIds: [
      "bintang-beer-box",
      "smirnoff-ice-box",
      "coca-cola-original-box",
      "ice-bag-4kg",
      "rent-ice-box-3-days",
      "aqua-mineral-600-box",
    ],
    inclusions: [
      "Box-level beer, Smirnoff Ice, mixer cans, ice, and water in one WhatsApp",
      "Stock confirmed before a rider leaves Abianbase — no surprise empty boxes",
      "Delivery to Canggu, Seminyak, Kuta, Ubud, and Tanah Lot when the pin works today",
      "A 3-day ice box you can add if the villa freezer cannot hold a party",
      "Cash or bank transfer; 21+",
    ],
    answer:
      "MadeBrings delivers party drinks to villas from a family shop in Abianbase, Badung, owned by Made Hendrik. People who search party drinks delivery Bali, villa party pack Canggu, or drinks for a villa party usually want boxes, not singles: a Bintang box at Rp 595.000, a Smirnoff Ice box at Rp 675.000, mixer can boxes at Rp 200.000, 4kg ice bags at Rp 25.000, and a 3-day ice box at Rp 150.000. WhatsApp the villa pin in Canggu, Seminyak, Kuta, Ubud, or Tanah Lot, the headcount, and whether you will pay cash or bank transfer. We confirm stock before anyone rides out. This is not a 24/7 bar-catering desk and we do not publish a 30-minute SLA. You must be 21 or older. Chat in the morning for an evening party so the rider can still come today.",
    faqs: [
      {
        question: "What should I order for a villa party in Canggu?",
        answer:
          "Start with a Bintang box at Rp 595.000 or a Smirnoff Ice box at Rp 675.000, a mixer can box at Rp 200.000, two 4kg ice bags, and Aqua. Add the 3-day ice box if the freezer is tiny. Chat the headcount.",
      },
      {
        question: "Can you do same-day party drinks in Seminyak?",
        answer:
          "Sometimes, if Made confirms stock and a rider. Chat in the morning for an evening party. We do not publish a 30-minute SLA or overnight bar catering.",
      },
      {
        question: "Do you mix cocktails or staff a bar?",
        answer:
          "No. We are a neighborhood shop. We deliver listed beer, Ice, mixers, ice, and water. Spirit bottles are a short unlisted shelf — ask on WhatsApp.",
      },
      {
        question: "How do I pay for a villa party pack?",
        answer:
          "Cash or bank transfer after we confirm the boxes. 21+ only. There is no trolley checkout.",
      },
    ],
    title: "Party drinks delivery in Bali: villa boxes, ice, one WhatsApp",
    description:
      "Party drinks delivery in Canggu and Bali from MadeBrings. Bintang box Rp 595.000, Smirnoff Ice box Rp 675.000, mixer boxes, ice. WhatsApp a villa pin. 21+.",
    excerpt:
      "Villa party tonight? Chat MadeBrings for boxes of Bintang or Ice, mixer cans, ice bags, and an esky — neighborhood prices, not a 24/7 catering desk.",
    keywords: [
      "party drinks delivery Bali",
      "villa party drinks Canggu",
      "villa party pack Bali",
      "drinks for villa party Bali",
      "beer box delivery Canggu",
      "party ice delivery Bali",
      "Seminyak party drinks",
      "group drinks delivery Bali",
    ],
    datePublished: "2026-12-29",
    dateModified: "2026-12-29",
    readingMinutes: 6,
    heroImage: cdnImage("photo-1519671482749-fd09be7ccebf"),
    heroAlt: "A table of cold drinks for a villa gathering in Bali",
    sections: [
      {
        paragraphs: [
          "Party drinks delivery Bali is a box query. Singles are for the first night. A villa Saturday wants a Bintang box, mixer cans, ice that does not vanish in an hour, and someone who answers WhatsApp.",
          "MadeBrings is not Boogaloo bar catering. We are a family shop in Abianbase. Use this page as the pack list. Use the homepage as the booking chat.",
        ],
        link: {
          href: "/",
          label: "Book the party pack on the money page",
        },
      },
      {
        heading: "A villa party pack from the listed shelf",
        paragraphs: [
          "Scale by headcount. These are the SKUs groups actually finish. Spirit bottles are unlisted — ask Made if you already have a duty-free bottle and only need mixers.",
        ],
        list: [
          "Bintang box — Rp 595.000 listed",
          "Smirnoff Ice box — Rp 675.000 listed",
          "Mixer can box — Rp 200.000 listed",
          "4kg ice bag — Rp 25.000 listed (order two or more)",
          "3-day ice box — Rp 150.000 listed",
          "Aqua 24 × 600ml — Rp 65.000 listed",
        ],
        link: {
          href: "/shop",
          label: "Browse boxes on the shop",
        },
      },
      {
        heading: "How to order for tonight",
        paragraphs: [
          "Chat in the morning. Send the villa pin, the boxes, ice, and cash or transfer. We confirm what is actually in the shop. Evening parties in Canggu or Seminyak should not wait until 7pm. 21+ only.",
        ],
        link: {
          href: "/blog/villa-fridge-restock-bali",
          label: "Smaller first-night restock list",
        },
      },
    ],
  },

];

export function getCommercialPosts() {
  return commercialPosts;
}
