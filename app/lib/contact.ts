export const OFFICES = [
  {
    name: "Lifestyle Aesthetics Trading LLC",
    tag: "Main Office",
    city: "Dubai",
    country: "United Arab Emirates",
    lines: [
      "Office 1914, 19th Floor, The Metropolis Tower",
      "Business Bay, Dubai, United Arab Emirates",
    ],
  },
  {
    name: "Life Style Trading Medicines and Medical Equipment L.L.C",
    tag: "Warehouse",
    city: "Dubai",
    country: "United Arab Emirates",
    lines: [
      "Warehouse No. 55, Goshi Warehouses",
      "Al Quoz 3, Dubai, United Arab Emirates",
    ],
  },
  {
    name: "Lifestyle Aesthetics Trading",
    tag: "Doha Office",
    city: "Doha",
    country: "Qatar",
    lines: [
      "1st Floor, Office No. 10, Al Qamra Holding",
      "Building No. 53, Zone 38, Street 893",
      "P.O. Box: 39170, Doha, Qatar",
    ],
  },
  {
    name: "Lifestyle Aesthetics Trading",
    tag: "Damascus",
    city: "Damascus",
    country: "Syria",
    lines: ["Syria, Damascus"],
  },
  {
    name: "Lifestyle Aesthetics Trading",
    tag: "Aleppo",
    city: "Aleppo",
    country: "Syria",
    lines: ["Syria, Aleppo"],
  },
] as const;

/** Update these when real numbers are confirmed. */
export const CONTACT = {
  email: "info@ls-aesthetics.com",
  phoneDisplay: "+971 4 435 7689",
  phoneTel: "+97144357689",
  faxDisplay: "+971 4 435 7671",
  poBox: "P.O. Box 296397, Dubai, U.A.E.",
  address:
    "Office 1914, 19th Floor, The Metropolis Tower, Business Bay, Dubai, United Arab Emirates",
  whatsappE164: "97144357689",
  whatsappMessage:
    "Hello Lifestyle Aesthetics team, I'd like to learn more about partnering with your team.",
} as const;

export function getWhatsAppHref() {
  const text = encodeURIComponent(CONTACT.whatsappMessage);
  return `https://wa.me/${CONTACT.whatsappE164}?text=${text}`;
}

export function getTelHref() {
  return `tel:${CONTACT.phoneTel}`;
}
