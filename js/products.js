/* ==========================================================================
   PARAM TEXTILE — Central Product & Specification Data Module
   Editable business catalogue data. Keep reference specs clearly labeled.
   Do not add unconfirmed stock counts, SKU numbers, or prices.
   ========================================================================== */

window.PARAM_DATA = {
  company: {
    brand: 'PARAM Textile',
    parent: 'PARAM Trading Enterprise',
    tagline: 'We empower Indian trust globally.',
    domain: 'https://www.pparam.com',
    email: 'pparam.exim.trade@gmail.com',
    phones: ['+91 9689609116']
  },

  terryProducts: [
    {
      id: 'bath-towels-standard',
      category: 'Bath Towels',
      name: 'Classic Cotton Bath Towels',
      shortDesc: 'Versatile everyday bath towels in standard loop terry construction, suitable for retail, wholesale, and institutional buyers.',
      construction: 'Standard Loop Terry',
      material: '100% Cotton (Ring-Spun / Combed options)',
      gsmRange: '450–600 GSM',
      gsmLabel: '450–600 GSM (Reference)',
      sizes: ['70 × 140 cm', '75 × 150 cm'],
      yarnCounts: '16s/1, 20s/1',
      colors: ['White', 'Ivory', 'Cream', 'Beige', 'Light Grey', 'Navy Blue', 'Sage Green'],
      finishing: 'Double-Stitched Hemming, Dobby Border option',
      image: 'assets/images/terry-towels/bath-towels.webp',
      fallbackImage: 'assets/images/terry-towels/bath-towels.jpg',
      gallery: [
        'assets/images/terry-towels/bath-towels.webp',
        'assets/images/terry-towels/terry-texture.webp',
        'assets/images/terry-towels/hotel-towels.webp'
      ],
      notes: 'Reference specifications only. Final GSM, yarn count, border design, and colour availability are confirmed upon enquiry.'
    },
    {
      id: 'hand-towels-hospitality',
      category: 'Hand Towels',
      name: 'Refined Dobby Hand Towels',
      shortDesc: 'Practical, absorbent hand towels with clean woven border options for hospitality washrooms, spas, and residential supply.',
      construction: 'Dobby Border Terry',
      material: '100% Cotton / Turkish Cotton options',
      gsmRange: '400–500 GSM',
      gsmLabel: '400–500 GSM (Reference)',
      sizes: ['40 × 60 cm', '50 × 90 cm'],
      yarnCounts: '16s/1, 20s/1, 24s/2',
      colors: ['White', 'Ivory', 'Cream', 'Beige', 'Sage Green', 'Chocolate Brown'],
      finishing: 'Dobby Border, Double-Stitched Hemming',
      image: 'assets/images/terry-towels/hand-towels.webp',
      fallbackImage: 'assets/images/terry-towels/hand-towels.jpg',
      gallery: [
        'assets/images/terry-towels/hand-towels.webp',
        'assets/images/terry-towels/terry-texture.webp',
        'assets/images/terry-towels/bath-towels.webp'
      ],
      notes: 'Available across standard hand and guest dimensions as reference specifications; custom requirements welcomed via enquiry.'
    },
    {
      id: 'face-towels-compact',
      category: 'Face Towels',
      name: 'Soft Pile Face & Guest Towels',
      shortDesc: 'Compact square and guest towels designed for gentle skin contact in hotels, wellness spaces, and retail sets.',
      construction: 'Low-Twist / Zero-Twist Terry',
      material: '100% Cotton / Cotton-Bamboo Blend options',
      gsmRange: '350–450 GSM',
      gsmLabel: '350–450 GSM (Reference)',
      sizes: ['30 × 30 cm', '30 × 50 cm'],
      yarnCounts: '20s/1, 24s/2, 30s/2',
      colors: ['White', 'Ivory', 'Cream', 'Dusty Pink', 'Light Grey'],
      finishing: 'Double-Stitched Hemming, Custom Colour options',
      image: 'assets/images/terry-towels/face-towels.webp',
      fallbackImage: 'assets/images/terry-towels/face-towels.jpg',
      gallery: [
        'assets/images/terry-towels/face-towels.webp',
        'assets/images/terry-towels/hand-towels.webp',
        'assets/images/terry-towels/terry-texture.webp'
      ],
      notes: 'Actual twist construction and fibre blend depend on the selected product and buyer specification.'
    },
    {
      id: 'bath-sheets-plush',
      category: 'Bath Sheets',
      name: 'Generous Plush Bath Sheets',
      shortDesc: 'Oversized terry bath sheets featuring long-loop or plush terry options for full-coverage comfort in luxury suites and retail.',
      construction: 'Long-Loop Terry',
      material: '100% Cotton / Egyptian Cotton options',
      gsmRange: '500–700 GSM',
      gsmLabel: '500–700 GSM (Reference)',
      sizes: ['90 × 180 cm', '100 × 180 cm'],
      yarnCounts: '16s/1, 20s/1, 24s/2',
      colors: ['White', 'Ivory', 'Beige', 'Chocolate Brown', 'Black', 'Navy Blue'],
      finishing: 'Jacquard Border, Dobby Border, Double-Stitched Hemming',
      image: 'assets/images/terry-towels/bath-sheets.webp',
      fallbackImage: 'assets/images/terry-towels/bath-sheets.jpg',
      gallery: [
        'assets/images/terry-towels/bath-sheets.webp',
        'assets/images/terry-towels/bath-towels.webp',
        'assets/images/terry-towels/terry-texture.webp'
      ],
      notes: 'Heavyweight GSM ranges are catalogue reference values; final weight and sizing are confirmed on buyer order.'
    },
    {
      id: 'kids-towels-gentle',
      category: 'Kids Towels',
      name: 'Kids Towels — Gentle Pastel Collection',
      shortDesc: 'Dedicated range of soft terry towels presented in cheerful, child-friendly pastel palettes and gentle cotton textures.',
      construction: 'Terry Velour',
      material: '100% Cotton / Cotton-Bamboo Blend options',
      gsmRange: '300–450 GSM',
      gsmLabel: '300–450 GSM (Reference)',
      sizes: ['Enquire for Sizes'],
      yarnCounts: '20s/1, 30s/2',
      colors: ['Dusty Pink', 'Sage Green', 'Cream', 'Ivory', 'White'],
      finishing: 'Custom Designs, Custom Colours, Decorative Borders',
      image: 'assets/images/terry-towels/kids-towels.webp',
      fallbackImage: 'assets/images/terry-towels/kids-towels.jpg',
      gallery: [
        'assets/images/terry-towels/kids-towels.webp',
        'assets/images/terry-towels/terry-texture.webp',
        'assets/images/terry-towels/face-towels.webp'
      ],
      notes: 'Dimensions, motifs, and colourways for Kids Towels are arranged strictly per buyer requirements upon enquiry.'
    },
    {
      id: 'hotel-towels-institutional',
      category: 'Hotel Towels',
      name: 'Hospitality & Hotel Terry Towels',
      shortDesc: 'Crisp white and tailored terry towels engineered for hospitality presentation, featuring durable double-stitched hems.',
      construction: 'Jacquard Terry',
      material: '100% Cotton / Cotton-Polyester Blend options',
      gsmRange: '450–600 GSM',
      gsmLabel: '450–600 GSM (Reference)',
      sizes: ['30 × 30 cm', '40 × 60 cm', '70 × 140 cm', '90 × 180 cm'],
      yarnCounts: '16s/1, 20s/1, 24s/2',
      colors: ['White', 'Ivory', 'Cream'],
      finishing: 'Double-Stitched Hemming, Dobby Border, Jacquard Border',
      image: 'assets/images/terry-towels/hotel-towels.webp',
      fallbackImage: 'assets/images/terry-towels/hotel-towels.jpg',
      gallery: [
        'assets/images/terry-towels/hotel-towels.webp',
        'assets/images/terry-towels/bath-towels.webp',
        'assets/images/terry-towels/terry-texture.webp'
      ],
      notes: 'Hospitality specifications, border customization, and bulk pack configurations are confirmed through buyer enquiry.'
    }
  ],

  terryConstructionTypes: [
    {
      code: '01',
      title: 'Standard Loop Terry',
      description: 'Uncut loops on both sides in a traditional terry towel construction, known for absorbency and everyday durability.'
    },
    {
      code: '02',
      title: 'Long-Loop Terry',
      description: 'Features longer pile loops that create a plush surface and higher moisture-holding potential.'
    },
    {
      code: '03',
      title: 'Terry Velour',
      description: 'One side is sheared to achieve a smooth, velvety finish suited to decorative presentation and printing, while the reverse retains uncut loops.'
    },
    {
      code: '04',
      title: 'Low-Twist / Zero-Twist Terry',
      description: 'Uses lightly twisted or untwisted yarn designed for a softer, loftier hand feel. Actual construction depends on the selected product.'
    },
    {
      code: '05',
      title: 'Jacquard Terry',
      description: 'Woven patterns integrated directly into the towel pile structure, suitable for decorative and custom-branded designs.'
    },
    {
      code: '06',
      title: 'Dobby Border Terry',
      description: 'Incorporates a decorative woven border along the towel edge to provide a clean, refined hospitality or retail finish.'
    }
  ],

  terryMaterials: [
    { name: '100% Cotton — Ring-Spun or Combed', note: 'Classic natural cotton fibre option.' },
    { name: 'Turkish Cotton', note: 'Material option subject to product confirmation.' },
    { name: 'Egyptian Cotton', note: 'Long-staple cotton option upon buyer request.' },
    { name: 'Cotton / Bamboo Blends', note: 'Blended fibre option for soft hand feel.' },
    { name: 'Cotton / Polyester Blends', note: 'Blended construction option for institutional durability.' },
    { name: 'Microfiber Terry — Polyester / Nylon', note: 'Synthetic terry option depending on application.' }
  ],

  terryGsmGroups: [
    { category: 'Lightweight', range: '300–450 GSM', use: 'Quick-drying everyday, gym, and travel applications (reference).' },
    { category: 'Medium Weight', range: '450–600 GSM', use: 'Balanced absorbency and comfort for home and hospitality (reference).' },
    { category: 'Heavyweight / Plush', range: '600+ GSM', use: 'Dense, fuller-bodied terry drape for luxury suites (reference).' }
  ],

  terryGsmDetailed: [
    '250–300 GSM',
    '300–350 GSM',
    '350–400 GSM',
    '400–450 GSM',
    '450–500 GSM',
    '500–600 GSM',
    '600–700 GSM'
  ],

  terrySizes: [
    { product: 'Face Towel', dimensions: '30 × 30 cm' },
    { product: 'Guest Towel', dimensions: '30 × 50 cm' },
    { product: 'Hand Towel', dimensions: '40 × 60 cm' },
    { product: 'Hand Towel', dimensions: '50 × 90 cm' },
    { product: 'Hair Towel', dimensions: '40 × 70 cm' },
    { product: 'Bath Towel', dimensions: '70 × 140 cm' },
    { product: 'Bath Towel', dimensions: '75 × 150 cm' },
    { product: 'Bath Sheet', dimensions: '90 × 180 cm' },
    { product: 'Bath Sheet', dimensions: '100 × 180 cm' }
  ],

  terryYarnCounts: ['10s/1', '16s/1', '20s/1', '24s/2', '30s/2'],

  terryColors: [
    { name: 'White', hex: '#FFFFFF' },
    { name: 'Ivory', hex: '#F7F4EB' },
    { name: 'Cream', hex: '#EFE8D8' },
    { name: 'Beige', hex: '#DECDB7' },
    { name: 'Light Grey', hex: '#D1D3D4' },
    { name: 'Navy Blue', hex: '#1F2F46' },
    { name: 'Sage Green', hex: '#8FA18F' },
    { name: 'Dusty Pink', hex: '#D8B3B5' },
    { name: 'Chocolate Brown', hex: '#4E382E' },
    { name: 'Black', hex: '#171717' }
  ],

  terryFinishing: [
    'Dobby Border',
    'Jacquard Border',
    'Decorative Borders',
    'Double-Stitched Hemming',
    'Custom Designs',
    'Custom Colours'
  ],

  whiteLinenProducts: [
    {
      id: 'white-bed-covers',
      category: 'White Bed Covers',
      name: 'White Bed Covers',
      shortDesc: 'Crisp, understated white bed covers tailored for refined residential bedrooms and hospitality environments.',
      colour: 'White',
      material: 'Enquire for Specifications',
      weaveType: 'Enquire for Specifications',
      threadCount: 'Enquire for Specifications',
      sizes: 'Enquire for Specifications',
      finish: 'Enquire for Specifications',
      packaging: 'Enquire for Specifications',
      image: 'assets/images/white-linen/bed-covers.webp',
      fallbackImage: 'assets/images/white-linen/bed-covers.jpg',
      gallery: [
        'assets/images/white-linen/bed-covers.webp',
        'assets/images/white-linen/dual-sets.webp',
        'assets/images/white-linen/cushion-covers.webp'
      ],
      notes: 'Fabric composition, weave type, thread count, and exact dimensions are confirmed upon buyer enquiry.'
    },
    {
      id: 'white-cushion-covers',
      category: 'White Cushion Covers',
      name: 'White Cushion Covers',
      shortDesc: 'Cleanly finished white cushion covers highlighting natural woven textile texture for bedrooms, lounges, and hotel suites.',
      colour: 'White',
      material: 'Enquire for Specifications',
      weaveType: 'Enquire for Specifications',
      threadCount: 'Enquire for Specifications',
      sizes: 'Enquire for Specifications',
      finish: 'Enquire for Specifications',
      packaging: 'Enquire for Specifications',
      image: 'assets/images/white-linen/cushion-covers.webp',
      fallbackImage: 'assets/images/white-linen/cushion-covers.jpg',
      gallery: [
        'assets/images/white-linen/cushion-covers.webp',
        'assets/images/white-linen/bed-covers.webp',
        'assets/images/white-linen/dual-sets.webp'
      ],
      notes: 'Size options, closure style, and fabric specifications are provided upon confirmation.'
    },
    {
      id: 'white-dual-sets',
      category: 'Dual Sets',
      name: 'Dual Sets',
      shortDesc: 'Coordinated White Linen Dual Sets presented for wholesale, retail, and hospitality buyers seeking cohesive textile pairings.',
      colour: 'White',
      material: 'Enquire for Specifications',
      weaveType: 'Enquire for Specifications',
      threadCount: 'Enquire for Specifications',
      sizes: 'Enquire for Specifications',
      finish: 'Enquire for Specifications',
      packaging: 'Enquire for Specifications',
      image: 'assets/images/white-linen/dual-sets.webp',
      fallbackImage: 'assets/images/white-linen/dual-sets.jpg',
      gallery: [
        'assets/images/white-linen/dual-sets.webp',
        'assets/images/white-linen/bed-covers.webp',
        'assets/images/white-linen/cushion-covers.webp'
      ],
      notes: 'Exact set composition, included pieces, fabric composition, and dimensions are confirmed directly with the buyer upon enquiry.'
    }
  ]
};
