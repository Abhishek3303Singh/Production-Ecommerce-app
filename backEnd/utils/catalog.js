const CLOTHING = ["XS", "S", "M", "L", "XL", "XXL"];
const SHOES = ["6", "7", "8", "9", "10", "11"];
module.exports = {
  Fashion: {
    hasVariants: true,
    genders: ["Men", "Women", "Kids", "Unisex"],
    types: {
      "T-Shirt": {
        size: CLOTHING,
        attributes: ["Material", "Fit", "Sleeve", "Pattern", "Neck"],
      },
      Shirt: {
        size: CLOTHING,
        attributes: ["Material", "Fit", "Sleeve", "Pattern"],
      },
      Jeans: {
        size: ["28", "30", "32", "34", "36", "38"],
        attributes: ["Material", "Fit", "Rise", "Wash"],
      },
      Kurtas: {
        size: CLOTHING,
        attributes: ["Material", "Fit", "Sleeve", "Occasion"],
      },
      Dresses: {
        size: CLOTHING,
        attributes: ["Material", "Length", "Occasion", "Pattern"],
      },
      Footwear: {
        size: SHOES,
        attributes: ["Material", "Closure", "Occasion"],
      },
    },
  },
  GenZTrends: {
    hasVariants: true,
    genders: ["Men", "Women", "Unisex"],
    types: {
      "Graphic Tees": {
        sizes: CLOTHING,
        attributes: ["Material", "Fit", "Print"],
      },
      Streetwear: {
        sizes: CLOTHING,
        attributes: ["Material", "Fit", "Pattern"],
      },
      Sneakers: { sizes: SHOES, attributes: ["Material", "Closure"] },
      Accessories: { attributes: ["Material", "Style"] }, 
    },
  },
  Electronics: {
    hasVariants: false,
    types: {
      Smartwatch: {
        attributes: [
          "Display Type",
          "Strap Material",
          "Connectivity",
          "Battery Life",
          "Water Resistance",
        ],
      },
      Earbuds: {
        attributes: [
          "Type",
          "Connectivity",
          "Battery Life",
          "Water Resistance",
          "Mic",
        ],
      },
      "Bluetooth Speaker": {
        attributes: [
          "Speaker Type",
          "Connectivity",
          "Battery Life",
          "Water Resistance",
        ],
      },
      Headphones: {
        attributes: [
          "Type",
          "Connectivity",
          "Battery Life",
          "Noise Cancellation",
        ],
      },
      "PC Accessories": { attributes: ["Connectivity", "Compatibility"] },
    },
  },
  'Home & Health': {
    hasVariants: false,
    types: {
      'Dry Fruits & Nuts': { attributes: ['Type', 'Weight', 'Pack Of'] },
      'Health Drinks':     { attributes: ['Weight', 'Flavour', 'Diet Type'] },
      'Supplements':       { attributes: ['Form', 'Weight', 'Flavour', 'Diet Type'] },
      'Health Devices':    { attributes: ['Type', 'Warranty', 'Power Source'] },
    },
  },
  'Toys & Baby': {
    hasVariants: false,
    genders: ['Boys', 'Girls', 'Unisex'],
    types: {
      'Toys':             { attributes: ['Age Group', 'Material', 'Battery Required', 'Pack Of'] },
      'Baby Care':        { attributes: ['Age Group', 'Material', 'Pack Of'] },
      'Learning & Games': { attributes: ['Age Group', 'Material', 'Players'] },
    },
  },
  'Home&Kitchen': {
    hasVariants: false,
    types: {
      'Cookware':             { attributes: ['Material', 'Capacity', 'Color', 'Induction Compatible'] },
      'Kitchen Appliances':   { attributes: ['Power', 'Capacity', 'Color', 'Warranty'] },
      'Storage & Containers': { attributes: ['Material', 'Capacity', 'Color', 'Pack Of'] },
      'Home Decor':           { attributes: ['Material', 'Color', 'Style'] },
      'Furnishing':           { attributes: ['Material', 'Size', 'Color', 'Pattern'] },
    },
  },

  "Sports & Fitness": {
    hasVariants: false,
    types: {
      "Gym Accessories": { attributes: ["Material", "Suitable For"] },
      "Fitness Equipment": {
        attributes: ["Material", "Weight", "Suitable For"],
      },
    },
  },
  Beauty: {
    hasVariants: false,
    types: {
      Deodorant: { attributes: ["Volume", "Fragrance", "Gender"] },
      "Skin Care": { attributes: ["Volume", "Skin Type"] },
      "Make-up": { attributes: ["Shade", "Finish"] },
    },
  },
};
