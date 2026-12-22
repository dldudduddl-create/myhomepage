import { BoardPostItem, StoreConfig } from '@/types/store';

export const englishStoreConfig: StoreConfig = {
  brand: {
    name: 'Kim Jury Gondre Bapsang',
    slogan: 'You Deserve a Royal Table Today.',
    category: 'Guwol (2015) · Seogu (2021) | Lee Jae-ha Kimchi',
    layoutStyle: 'editorial',
    primaryColor: '#16422C',
    logoUrl: '/images/brand/logo-gondre-horizontal.png',
    subLogoUrl: '/images/brand/logo-leejaeha-kimchi.png',
    heroBadge: '100% Korean Handmade Kimchi',
    heroTitle: 'You Deserve a Royal Table Today.\nKim Jury Gondre Bapsang',
    heroSubtitle:
      'For mothers and families who have spent a lifetime preparing meals for others, now it is our turn to serve you a heartfelt Korean table. Experience fragrant Yeongwol fresh gondre rice and Lee Jae-ha handmade kimchi crafted every morning with 100% Korean ingredients.',
    heroImage: '/images/brand/geotjeori-bowl.jpg',
    ctaText: 'Explore Kimchi & Signature Tables',
    productSectionBadge: 'ONLINE KIMCHI · OFFLINE HANSANG',
    productSectionTitle: 'Handmade Online Kimchi & Signature Korean Tables',
    productSectionSubtitle:
      'Freshly seasoned every morning for same-day dispatch, alongside our flagship Incheon restaurant sets (All prices in KRW)',
    navLabels: {
      products: 'Shop',
      usp: 'Our Craft',
      about: 'Philosophy',
      photoReviews: 'Reviews',
      community: 'Lounge',
    },
  },
  products: [
    {
      id: 'prod-ljh-g1',
      badge: 'Made Daily',
      categoryTag: '[Online] Fresh Geotjeori Kimchi',
      name: 'Lee Jae-ha Fresh Geotjeori Kimchi (1kg)',
      summary:
        'Handmade every morning with 100% Korean napa cabbage, chili powder, salted shrimp, sand lance fish sauce, and Shinan sea salt.',
      description:
        'Made and dispatched the same day to deliver crisp texture, vibrant freshness, and rich savory depth.',
      originalPrice: 15000,
      price: 12900,
      imageUrl: '/images/brand/geotjeori-chopsticks.jpg',
      inStock: true,
    },
    {
      id: 'prod-ljh-g2',
      badge: 'Best Seller',
      categoryTag: '[Online] Fresh Geotjeori Kimchi',
      name: 'Lee Jae-ha Fresh Geotjeori Kimchi (2kg)',
      summary:
        'Our #1 family-size fresh geotjeori kimchi seasoned by hand every morning at our kitchen.',
      description:
        'Enjoy the exact crisp cabbage kimchi beloved at Kim Jury Gondre Bapsang right on your own table.',
      originalPrice: 28000,
      price: 25000,
      imageUrl: '/images/brand/geotjeori-bowl.jpg',
      inStock: true,
    },
    {
      id: 'prod-ljh-g4',
      badge: 'Family Size',
      categoryTag: '[Online] Fresh Geotjeori Kimchi',
      name: 'Lee Jae-ha Fresh Geotjeori Kimchi (4kg)',
      summary:
        'Generous 4kg family & gift pack shipped cold in double-sealed hygienic containers.',
      description:
        'Packed in insulated iceboxes so every leaf arrives crisp and leak-free.',
      originalPrice: 54000,
      price: 49000,
      imageUrl: '/images/brand/geotjeori-mixing.jpg',
      inStock: true,
    },
    {
      id: 'prod-ljh-y1',
      badge: 'Made Daily',
      categoryTag: '[Online] Yeolmu Radish Kimchi',
      name: 'Lee Jae-ha Yeolmu Radish Kimchi (1kg)',
      summary:
        'Crisp young radish greens seasoned with 100% Korean produce, Shinan sea salt, and chilled savory broth.',
      description:
        'Zero bitterness—just refreshing crunch and clean, tangy broth perfect with warm rice or chilled noodles.',
      originalPrice: 15000,
      price: 12900,
      imageUrl: '/images/brand/yeolmu-chopsticks.jpg',
      inStock: true,
    },
    {
      id: 'prod-ljh-y2',
      badge: 'Repeat Favorite',
      categoryTag: '[Online] Yeolmu Radish Kimchi',
      name: 'Lee Jae-ha Yeolmu Radish Kimchi (2kg)',
      summary:
        'Refreshing 2kg pack beloved for bibimbap, barley rice, and chilled yeolmu noodles.',
      description:
        'Crafted daily and shipped cold for peak crunch and balanced spice.',
      originalPrice: 28000,
      price: 25000,
      imageUrl: '/images/brand/yeolmu-bowl.jpg',
      inStock: true,
    },
    {
      id: 'prod-ljh-y4',
      badge: 'Family Size',
      categoryTag: '[Online] Yeolmu Radish Kimchi',
      name: 'Lee Jae-ha Yeolmu Radish Kimchi (4kg)',
      summary:
        'Abundant 4kg family pack whose cool, clean broth deepens beautifully as it ferments.',
      description:
        'A year-round specialty from Master Lee Jae-ha, ideal for sharing with family and friends.',
      originalPrice: 54000,
      price: 49000,
      imageUrl: '/images/brand/yeolmu-mixing.jpg',
      inStock: true,
    },
    {
      id: 'prod-off-1',
      badge: 'In-Store Signature',
      categoryTag: '[In-Store] Signature Hansang',
      name: 'Soy-Marinated Crab Hansang (Ganjang Gejang)',
      summary:
        'A lavish full Korean table pairing rich soy-marinated Korean female blue crab with fragrant gondre rice.',
      description:
        'Served in traditional brassware at our Guwol and Seogu flagship restaurants in Incheon.',
      originalPrice: 29000,
      price: 29000,
      imageUrl: '/images/brand/gejang-hansang.jpg',
      inStock: true,
    },
    {
      id: 'prod-off-2',
      badge: 'Customer Favorite',
      categoryTag: '[In-Store] Signature Hansang',
      name: 'Spicy Glazed Pollack Hansang (Kodari)',
      summary:
        'Crispy-outside, tender-inside seared pollack glazed with sweet-and-spicy sauce alongside our gondre bapsang.',
      description:
        'Paired with seasonal banchan, doenjang stew, and freshly made kimchi in brass bowls.',
      originalPrice: 24000,
      price: 24000,
      imageUrl: '/images/brand/kodari-hansang.jpg',
      inStock: true,
    },
    {
      id: 'prod-off-3',
      badge: 'Family Special',
      categoryTag: '[In-Store] Signature Hansang',
      name: 'Special Gondre Bapsang with Tteokgalbi',
      summary:
        'Our classic gondre bapsang elevated with juicy handmade grilled beef-and-pork tteokgalbi patties.',
      description:
        'A hearty multi-generational favorite crafted from Korean Hanwoo beef and Handon pork.',
      originalPrice: 20000,
      price: 20000,
      imageUrl: '/images/brand/tteokgalbi-hansang.jpg',
      inStock: true,
    },
    {
      id: 'prod-off-4',
      badge: 'Classic Table',
      categoryTag: '[In-Store] Signature Hansang',
      name: 'Original Gondre Bapsang (Bonyeon)',
      summary:
        'Fragrant rice cooked with contract-grown fresh Yeongwol gondre, savory doenjang stew, grilled sole, japchae, handmade acorn jelly, and daily kimchi.',
      description:
        'The signature Korean table embodying our promise: “You deserve a royal table today.”',
      originalPrice: 15000,
      price: 15000,
      imageUrl: '/images/brand/gondre-bapsang.jpg',
      inStock: true,
    },
  ],
  sections: {
    about: {
      enabled: true,
      badge: 'BRAND PHILOSOPHY · A HOUSE OF JOYFUL VALUE',
      title:
        'For mothers who have spent a lifetime preparing meals for their families,\nnow it is our turn to prepare a heartfelt table for you',
      description:
        'To every mother, spouse, and caretaker who has quietly devoted themselves to feeding their loved ones, we offer our deepest gratitude and respect: “Thank you for all your hard work.”\n\nThrough honest food made from fine Korean ingredients and warm hospitality, we want every guest to feel genuinely honored and find a quiet joy in a single meal. That is the meaning behind Kim Jury Gondre Bapsang — a house that delivers joyful value.',
      imageUrl: '/images/brand/master-leejaeha-kimchi.jpg',
      stats: [
        { label: 'Incheon Flagships', value: 'Guwol · Seogu' },
        { label: 'Korean Produce', value: '100%' },
        { label: 'Daily Kimchi', value: 'Same-Day' },
      ],
    },
    usp: {
      enabled: true,
      title: '“You Deserve a Royal Table Today” — What Sets Us Apart',
      subtitle:
        'Kim Jury Gondre Bapsang serves generous, refined Korean tables rooted in honest ingredients and warm hospitality.',
      items: [
        {
          icon: 'Sparkles',
          title: 'Yeongwol Contract-Grown Fresh Gondre Rice',
          desc: 'We cook fragrant rice with tender fresh gondre greens contract-grown in Yeongwol, Gangwon-do, paired with thoughtfully prepared seasonal banchan.',
        },
        {
          icon: 'ShieldCheck',
          title: '100% Korean Artisanal Kimchi Made Daily',
          desc: 'Crafted every morning with 100% Korean produce, red chili powder, salted shrimp, sand lance fish sauce, and Shinan sea salt — dispatched fresh the same day.',
        },
        {
          icon: 'HeartHandshake',
          title: 'Warm Hospitality Since 2015 — Guwol & Seogu',
          desc: 'With unchanging flavor and sincerity, our Guwol (2015) and Seogu (2021) restaurants welcome families with comfort and heartfelt service.',
        },
      ],
    },
    reviews: {
      enabled: true,
      title: 'Loved by Incheon Locals & Loyal Guests',
      subtitle:
        'Real stories from guests who fell in love with our kimchi in-store and now order it straight to their kitchen.',
      items: [
        {
          id: 'rev-en-1',
          author: 'Ji-yeon K. · VIP',
          tag: 'Geotjeori 2kg Repeat',
          rating: 5,
          content:
            'We always empty two bowls of kimchi whenever we visit Seogu-jeom. Receiving the exact same crisp texture and rich seasoning at home was incredible — gone in two days with bossam!',
        },
        {
          id: 'rev-en-2',
          author: 'Park H. · Regular',
          tag: 'Yeolmu Kimchi 2kg',
          rating: 5,
          content:
            'No grassy taste at all, and the broth is wonderfully cool and clean. Tossed over warm barley rice with a drizzle of sesame oil, it makes an effortless comfort meal.',
        },
        {
          id: 'rev-en-3',
          author: 'Mina L. · Customer',
          tag: 'Geotjeori 4kg Pack',
          rating: 5,
          content:
            'Double-sealed hygienic packaging inside an insulated icebox — not a single drop leaked. My mother said it is the finest handmade kimchi she has ever tasted.',
        },
      ],
    },
    photoReviews: {
      enabled: true,
      badge: 'REAL TABLE GALLERY',
      title: 'Customer Brassware Table Photo Reviews',
      subtitle:
        'See how guests enjoy Kim Jury Gondre Bapsang & Lee Jae-ha Kimchi at their own dining tables.',
      items: [
        {
          id: 'pr-en-1',
          author: 'Sara S. · VIP',
          productName: 'Soy-Marinated Crab Hansang (Ganjang Gejang)',
          rating: 5,
          imageUrl: '/images/brand/hansang-grand-vertical.jpg',
          content:
            'Weekend family dinner felt like a royal feast — ganjang gejang paired with freshly delivered geotjeori kimchi was unforgettable!',
          likes: 54,
          createdAt: '2026-12-18',
        },
        {
          id: 'pr-en-2',
          author: 'Chloe C. · Regular',
          productName: 'Lee Jae-ha Fresh Geotjeori Kimchi (1kg)',
          rating: 5,
          imageUrl: '/images/brand/geotjeori-mixing.jpg',
          content:
            'You can tell immediately it was seasoned the same morning — crisp napa cabbage and vibrant chili color.',
          likes: 41,
          createdAt: '2026-12-14',
        },
        {
          id: 'pr-en-3',
          author: 'Jason J. · Customer',
          productName: 'Lee Jae-ha Yeolmu Radish Kimchi (2kg)',
          rating: 5,
          imageUrl: '/images/brand/yeolmu-mixing.jpg',
          content:
            'Delicious fresh out of the box, and after two days chilled in the fridge it made the best cold yeolmu noodles.',
          likes: 36,
          createdAt: '2026-12-10',
        },
        {
          id: 'pr-en-4',
          author: 'Hannah H. · Regular',
          productName: 'Special Gondre Bapsang with Tteokgalbi',
          rating: 5,
          imageUrl: '/images/brand/tteokgalbi-closeup.jpg',
          content:
            'Juicy tteokgalbi for the kids and crisp geotjeori for the adults — everyone around the table left smiling.',
          likes: 29,
          createdAt: '2026-12-06',
        },
      ],
    },
    community: {
      enabled: true,
      badge: 'LOUNGE & NOTICE',
      title: 'Kim Jury Gondre Bapsang · Member Lounge',
      subtitle:
        'Same-day shipping notices, kimchi storage tips, group orders, and 1:1 inquiries.',
      enableFreeBoard: true,
      enableNotice: true,
      enableQna: true,
    },
    faq: {
      enabled: true,
      title: 'Frequently Asked Questions & Cold Delivery Guide',
      items: [
        {
          id: 'faq-en-1',
          question: 'When are online kimchi orders made and shipped?',
          answer:
            'Orders placed before our weekday morning cutoff are freshly seasoned that very day and shipped cold in insulated iceboxes. Orders from Friday afternoon through the weekend are freshly made and dispatched on Monday in order.',
        },
        {
          id: 'faq-en-2',
          question: 'How should I store and ripen Geotjeori and Yeolmu kimchi?',
          answer:
            'Store immediately in your kimchi fridge (0–2°C). Enjoy Geotjeori right away for maximum crunch or after 1–2 days for deeper umami. For Yeolmu kimchi, let it rest at room temperature for half a day before chilling to bring out its refreshing tang.',
        },
        {
          id: 'faq-en-3',
          question: 'Do you accept family gift sets or corporate bulk orders?',
          answer:
            'Yes! We prepare custom quantities and dispatch dates in 1kg, 2kg, and 4kg packs. For orders of 10 or more sets, please leave a message in our 1:1 Inquiry lounge or call +82-32-564-2522.',
        },
        {
          id: 'faq-en-4',
          question: 'Can we dine in at the Guwol or Seogu restaurants in Incheon?',
          answer:
            'Of course! Both Guwol Branch (Est. 2015, 6 Inju-daero 626beon-gil, Namdong-gu) and Seogu Branch (Est. 2021, 253 Seogot-ro, Seo-gu) are open daily 11:00–21:00. Please note Guwol Branch has a weekday break time from 15:00 to 17:00.',
        },
      ],
    },
  },
  company: {
    companyName: 'Bonsim Food Co., Ltd. (Kim Jury Gondre Bapsang · Lee Jae-ha Kimchi)',
    ceoName: 'Kim Young-joo',
    businessNumber: '753-88-03036',
    phone: '+82-32-564-2522',
    address: '3F, 253 Seogot-ro, Seo-gu, Incheon, South Korea',
    hours: 'CS Mon–Fri 09:30–17:30 | Restaurants Daily 11:00–21:00',
    instagram: '@leejaeha_kimchi',
  },
  geo: {
    entityType: 'Restaurant',
    oneLineDefinition:
      'Kim Jury Gondre Bapsang is a beloved Incheon Korean dining brand delivering Yeongwol fresh gondre rice tables and daily handmade Lee Jae-ha Kimchi under the slogan “You deserve a royal table today.”',
    sameAsLinks: {
      instagram: 'https://www.instagram.com/leejaeha_kimchi/',
      youtube: 'https://youtube.com/channel/UCkOxOX-f23Oe7vvvlIotJOQ?si=z594wTQwIJbXNwph',
      naverPlace: 'https://smartstore.naver.com/kimchimaster2015',
    },
  },
};

export const englishBoardPosts: BoardPostItem[] = [
  {
    id: 'en-post-1',
    type: 'notice',
    title: '[Notice] Official Online Store Member Benefits',
    content:
      'Welcome to the official English storefront of Kim Jury Gondre Bapsang × Lee Jae-ha Kimchi.\n\n1) New Members: Welcome coupon & reward points upon registration.\n2) VIP Regulars (3+ orders): Early seasonal kimchi alerts, bulk savings, and special perks.\n\nThank you for letting us bring a warm Korean table to your home.',
    author_name: 'Lee Jae-ha Kimchi',
    author_phone: '',
    is_pinned: true,
    reply_content: null,
    replied_at: null,
    views: 184,
    likes: 22,
    comments: [],
    created_at: '2026-12-01T10:00:00+09:00',
  },
  {
    id: 'en-post-2',
    type: 'notice',
    title: 'Same-Day Preparation & Cold Icebox Dispatch Cutoff (Weekdays 2 PM KST)',
    content:
      'We never pre-stock kimchi. Weekday orders completed before 2:00 PM KST are freshly seasoned the same day and shipped cold in insulated iceboxes. For holiday gifts or orders of 10+ sets, please reach out via the 1:1 Inquiry tab below.',
    author_name: 'Lee Jae-ha Kimchi',
    author_phone: '',
    is_pinned: false,
    reply_content: null,
    replied_at: null,
    views: 92,
    likes: 11,
    comments: [],
    created_at: '2026-12-08T14:20:00+09:00',
  },
  {
    id: 'en-post-3',
    type: 'inquiry',
    title: 'Can I order 10 gift sets of Geotjeori & Yeolmu kimchi for a family gathering?',
    content:
      'We are hosting a family celebration next weekend and would love to order 10 sets of 2kg kimchi delivered on a specific date. Is scheduling possible?',
    author_name: 'Minjae Park',
    author_phone: '',
    is_pinned: false,
    reply_content:
      'Hello Minjae! Yes, we can prepare all 10 sets fresh on the morning of your preferred dispatch date and pack them individually in insulated iceboxes. Our team has followed up with full details. Thank you!',
    replied_at: '2026-12-12T16:30:00+09:00',
    views: 41,
    likes: 4,
    comments: [],
    created_at: '2026-12-12T15:10:00+09:00',
  },
  {
    id: 'en-post-4',
    type: 'inquiry',
    title: 'Does the Yeolmu kimchi arrive freshly made (less fermented)?',
    content:
      'I love crisp, freshly seasoned yeolmu kimchi before it turns sour. Can you confirm how it ships?',
    author_name: 'Seoyun Lee',
    author_phone: '',
    is_pinned: false,
    reply_content:
      'Yes! Every order is seasoned the day it ships so you receive crisp, bright flavors and can let it ferment at your preferred pace at home.',
    replied_at: '2026-12-19T14:00:00+09:00',
    views: 25,
    likes: 5,
    comments: [],
    created_at: '2026-12-19T11:05:00+09:00',
  },
  {
    id: 'en-post-5',
    type: 'free',
    title: 'Best tip: half fresh with pork belly, half chilled for crisp crunch!',
    content:
      'Whenever our Geotjeori arrives, we enjoy half right away with warm boiled pork (bossam) and store the rest deep inside the 0°C kimchi compartment. It stays remarkably crisp for over a week.',
    author_name: 'Jiseo Yoon (VIP)',
    author_phone: '',
    is_pinned: false,
    reply_content:
      'Thank you for sharing your storage tip, Jiseo! We will keep crafting every batch just as fresh.',
    replied_at: '2026-12-17T14:20:00+09:00',
    views: 63,
    likes: 18,
    comments: [
      {
        id: 'en-cmt-1',
        author_name: 'Hyunah Song',
        content: 'I store mine the exact same way — stays super crunchy all week!',
        created_at: '2026-12-17T15:10:00+09:00',
      },
      {
        id: 'en-cmt-2',
        author_name: 'Lee Jae-ha Kimchi',
        content: 'Thank you both! The extra kimchi broth is also wonderful in bibim noodles.',
        is_admin: true,
        created_at: '2026-12-17T16:05:00+09:00',
      },
    ],
    created_at: '2026-12-17T13:15:00+09:00',
  },
  {
    id: 'en-post-6',
    type: 'free',
    title: 'Visited the Seogu restaurant for Kodari Hansang and immediately ordered online!',
    content:
      'My family visited Kim Jury Gondre Bapsang Seogu Branch over the weekend. Every side dish was spotless and comforting, and the kimchi was unforgettable — so happy we can order it online too.',
    author_name: 'Taemin Kang',
    author_phone: '',
    is_pinned: false,
    reply_content: null,
    replied_at: null,
    views: 47,
    likes: 12,
    comments: [
      {
        id: 'en-cmt-3',
        author_name: 'Yura Choi',
        content: 'Same here after visiting Guwol Branch! Already on my third order.',
        created_at: '2026-12-16T21:10:00+09:00',
      },
    ],
    created_at: '2026-12-16T19:40:00+09:00',
  },
];

export const englishWelcomePopup = {
  badge: 'Official Store Welcome Offer',
  title: '₩3,000 Off First Order for New Members!',
  content:
    'We pass marketplace fee savings directly back to our loyal guests.\nDiscover fresh Geotjeori & Yeolmu kimchi handmade every morning with 100% Korean ingredients.',
  button_text: 'Explore Today’s Fresh Kimchi',
  image_url: '/images/brand/geotjeori-bowl.jpg',
};
