import type { SiteData } from '../types';

export const DEFAULT_SITE_DATA: SiteData = {
  logoUrl: null,
  heroSlides: [
    {
      id: 'hero-1',
      imageUrl: '/images/hero-1.jpg',
      eyebrow: 'WEDDINGS  |  PRE & POST WEDDING  |  FILMS',
      headline: 'Storytellers\nof Your\nSpecial Moments',
      subtext:
        'Cinematic visuals, timeless photographs, and authentic memories that last a lifetime.',
    },
    {
      id: 'hero-2',
      imageUrl: '/images/hero-2.jpg',
      eyebrow: 'TRADITIONAL  |  CANDID  |  CINEMATIC',
      headline: 'Every Ritual\nTold With\nGrace & Warmth',
      subtext:
        'From sacred temple vows to joyful evening receptions, we preserve the soul of your celebration.',
    },
    {
      id: 'hero-3',
      imageUrl: '/images/hero-3.jpg',
      eyebrow: 'OUTDOOR SHOOTS  |  GOLDEN HOUR STORIES',
      headline: 'Timeless Love\nIn Natural\nGolden Light',
      subtext:
        'Thoughtfully crafted pre & post wedding sessions across Madurai and scenic destinations.',
    },
    {
      id: 'hero-4',
      imageUrl: '/images/wedding-candid.jpg',
      eyebrow: 'MADURAI  |  TAMIL NADU  |  DESTINATIONS',
      headline: 'Real Emotions\nCaptured\nEffortlessly',
      subtext:
        'We blend into your celebration so every laugh, tear, and quiet glance feels completely natural.',
    },
  ],
  services: [
    {
      id: 'srv-1',
      categoryKey: 'wedding-photography',
      title: 'Wedding Photography',
      subtitle: 'Traditional & Candid Stories',
      description:
        'Full-day traditional and candid coverage crafted into heirloom albums and timeless wedding galleries.',
    },
    {
      id: 'srv-2',
      categoryKey: 'wedding-films',
      title: 'Wedding Films',
      subtitle: 'Cinematic Highlights',
      description:
        'Direct-hosted HD wedding teasers and highlight films graded in warm cinematic tones with authentic ambient audio and vows.',
    },
    {
      id: 'srv-3',
      categoryKey: 'pre-post-wedding',
      title: 'Pre & Post Wedding',
      subtitle: 'Outdoor Couple Shoots',
      description:
        'Curated outdoor portrait sessions at golden hour across heritage spots, hill stations, and tranquil coastal backdrops.',
    },
    {
      id: 'srv-4',
      categoryKey: 'newborn',
      title: 'Newborn',
      subtitle: 'Fine-Art Studio Collage',
      description:
        'Calm, baby-led studio sessions using soft neutral textures and diffused natural light to celebrate your little one’s earliest days.',
    },
    {
      id: 'srv-5',
      categoryKey: 'maternity',
      title: 'Maternity',
      subtitle: 'Graceful Motherhood Portraits',
      description:
        'Serene indoor and outdoor maternity portraits designed to honor the glow, warmth, and anticipation of motherhood.',
    },
  ],
  albums: [
    // 10 Wedding Photography Client Slots
    {
      id: 'wed-1',
      category: 'wedding-photography',
      coupleName: 'Karthik & Reshma',
      eventTitle: 'Traditional Temple Muhurtham',
      location: 'Madurai',
      date: 'November 2026',
      coverUrl: '/images/hero-1.jpg',
      description:
        'A vibrant South Indian temple wedding glowing with jasmine garlands, silk Kanjeevarams, and heartfelt family laughter.',
      photos: [
        { id: 'w1-1', url: '/images/hero-1.jpg', caption: 'Golden hour couple portrait', sizeMB: 2.4 },
        { id: 'w1-2', url: '/images/wedding-candid.jpg', caption: 'Flower shower celebration', sizeMB: 1.9 },
        { id: 'w1-3', url: '/images/hero-2.jpg', caption: 'Traditional oil lamp ceremony', sizeMB: 2.1 },
        { id: 'w1-4', url: '/images/packages-rings.jpg', caption: 'Wedding ring detail', sizeMB: 1.6 },
      ],
    },
    {
      id: 'wed-2',
      category: 'wedding-photography',
      coupleName: 'Arjun & Divya',
      eventTitle: 'Royal Reception & Muhurtham',
      location: 'Coimbatore',
      date: 'October 2026',
      coverUrl: '/images/wedding-candid.jpg',
      description:
        'Two unforgettable days celebrating love, classical music, and candid joy surrounded by family.',
      photos: [
        { id: 'w2-1', url: '/images/wedding-candid.jpg', caption: 'Petal toss joy', sizeMB: 2.2 },
        { id: 'w2-2', url: '/images/hero-1.jpg', caption: 'Bride & groom portrait', sizeMB: 2.4 },
        { id: 'w2-3', url: '/images/hero-2.jpg', caption: 'Evening rituals', sizeMB: 2.0 },
      ],
    },
    {
      id: 'wed-3',
      category: 'wedding-photography',
      coupleName: 'Vignesh & Meera',
      eventTitle: 'Heritage Courtyard Wedding',
      location: 'Karaikudi',
      date: 'September 2026',
      coverUrl: '/images/hero-2.jpg',
      description:
        'Set amidst Chettinad pillars and brass lamps, an intimate ceremony honoring timeless Tamil traditions.',
      photos: [
        { id: 'w3-1', url: '/images/hero-2.jpg', caption: 'Sacred lamp lighting', sizeMB: 2.3 },
        { id: 'w3-2', url: '/images/packages-rings.jpg', caption: 'Heirloom gold details', sizeMB: 1.8 },
        { id: 'w3-3', url: '/images/wedding-candid.jpg', caption: 'Candid smiles', sizeMB: 2.0 },
      ],
    },
    {
      id: 'wed-4',
      category: 'wedding-photography',
      coupleName: 'Pradeep & Ananya',
      eventTitle: 'Sunset Garden Vows',
      location: 'Madurai',
      date: 'August 2026',
      coverUrl: '/images/hero-3.jpg',
      description:
        'Warm amber skies, open-air floral mandapam, and effortless candid storytelling from dawn to dusk.',
      photos: [
        { id: 'w4-1', url: '/images/hero-3.jpg', caption: 'Dusk silhouette', sizeMB: 2.1 },
        { id: 'w4-2', url: '/images/prewedding-outdoor.jpg', caption: 'Garden walk', sizeMB: 1.9 },
      ],
    },
    {
      id: 'wed-5',
      category: 'wedding-photography',
      coupleName: 'Surya & Keerthi',
      eventTitle: 'Grand Kanjeevaram Wedding',
      location: 'Trichy',
      date: 'July 2026',
      coverUrl: '/images/packages-rings.jpg',
      description:
        'Classic bridal portraiture and emotional family moments framed in rich cinematic gold.',
      photos: [
        { id: 'w5-1', url: '/images/packages-rings.jpg', caption: 'Gold ring heirloom', sizeMB: 1.7 },
        { id: 'w5-2', url: '/images/hero-1.jpg', caption: 'Couple close-up', sizeMB: 2.3 },
      ],
    },
    {
      id: 'wed-6',
      category: 'wedding-photography',
      coupleName: 'Nithin & Harini',
      eventTitle: 'Morning Muhurtham Story',
      location: 'Dindigul',
      date: 'June 2026',
      coverUrl: '/images/prewedding-outdoor.jpg',
      description:
        'Intimate morning rituals, soft natural light, and timeless laughter with loved ones.',
      photos: [
        { id: 'w6-1', url: '/images/prewedding-outdoor.jpg', caption: 'Quiet morning portrait', sizeMB: 2.0 },
        { id: 'w6-2', url: '/images/wedding-candid.jpg', caption: 'Celebration shower', sizeMB: 1.8 },
      ],
    },
    {
      id: 'wed-7',
      category: 'wedding-photography',
      coupleName: 'Siddharth & Lakshmi',
      eventTitle: 'Traditional Brass Lamp Wedding',
      location: 'Thanjavur',
      date: 'May 2026',
      coverUrl: '/images/hero-2.jpg',
      description:
        'Rich cultural heritage meeting fine-art wedding storytelling in the heart of Thanjavur.',
      photos: [
        { id: 'w7-1', url: '/images/hero-2.jpg', caption: 'Ceremony glow', sizeMB: 2.2 },
        { id: 'w7-2', url: '/images/hero-1.jpg', caption: 'Bridal portrait', sizeMB: 2.1 },
      ],
    },
    {
      id: 'wed-8',
      category: 'wedding-photography',
      coupleName: 'Gautham & Priya',
      eventTitle: 'Intimate Bridal & Reception',
      location: 'Madurai',
      date: 'April 2026',
      coverUrl: '/images/hero-1.jpg',
      description:
        'Every glance and garland exchange captured cleanly without interrupting the flow of the day.',
      photos: [
        { id: 'w8-1', url: '/images/hero-1.jpg', caption: 'Silk & jasmine portrait', sizeMB: 2.0 },
        { id: 'w8-2', url: '/images/packages-rings.jpg', caption: 'Ring exchange macro', sizeMB: 1.5 },
      ],
    },
    {
      id: 'wed-9',
      category: 'wedding-photography',
      coupleName: 'Rakesh & Nandini',
      eventTitle: 'Evening Engagement & Wedding',
      location: 'Theni',
      date: 'March 2026',
      coverUrl: '/images/wedding-candid.jpg',
      description:
        'A lively celebration full of warmth, music, and unposed joy with close friends and family.',
      photos: [
        { id: 'w9-1', url: '/images/wedding-candid.jpg', caption: 'Happy moment', sizeMB: 2.1 },
        { id: 'w9-2', url: '/images/hero-3.jpg', caption: 'Evening walk', sizeMB: 1.9 },
      ],
    },
    {
      id: 'wed-10',
      category: 'wedding-photography',
      coupleName: 'Bharath & Swathi',
      eventTitle: 'Hillview Destination Wedding',
      location: 'Kodaikanal',
      date: 'February 2026',
      coverUrl: '/images/hero-3.jpg',
      description:
        'Misty morning vows and golden sunset portraits overlooking the hills of Kodaikanal.',
      photos: [
        { id: 'w10-1', url: '/images/hero-3.jpg', caption: 'Sunset hills silhouette', sizeMB: 2.3 },
        { id: 'w10-2', url: '/images/prewedding-outdoor.jpg', caption: 'Pine forest portrait', sizeMB: 2.0 },
      ],
    },

    // 10 Pre & Post Wedding Outdoor Client Slots
    {
      id: 'pre-1',
      category: 'pre-post-wedding',
      coupleName: 'Dinesh & Kavya',
      eventTitle: 'Kodaikanal Mist Outdoor Shoot',
      location: 'Kodaikanal',
      date: 'November 2026',
      coverUrl: '/images/prewedding-outdoor.jpg',
      description:
        'Lush greenery, gentle morning mist, and unhurried golden hour frames for an effortless couple story.',
      photos: [
        { id: 'p1-1', url: '/images/prewedding-outdoor.jpg', caption: 'In the greenery', sizeMB: 2.1 },
        { id: 'p1-2', url: '/images/hero-3.jpg', caption: 'Golden hour silhouette', sizeMB: 1.9 },
      ],
    },
    {
      id: 'pre-2',
      category: 'pre-post-wedding',
      coupleName: 'Harish & Shruti',
      eventTitle: 'Sunset Meadow Pre-Wedding',
      location: 'Alagar Hills, Madurai',
      date: 'October 2026',
      coverUrl: '/images/hero-3.jpg',
      description:
        'Amber backlit silhouettes and breezy candid moments just outside Madurai.',
      photos: [
        { id: 'p2-1', url: '/images/hero-3.jpg', caption: 'Holding hands at sunset', sizeMB: 2.0 },
        { id: 'p2-2', url: '/images/prewedding-outdoor.jpg', caption: 'Candid greenery portrait', sizeMB: 1.8 },
      ],
    },
    {
      id: 'pre-3',
      category: 'pre-post-wedding',
      coupleName: 'Ajith & Ramya',
      eventTitle: 'Post-Wedding Silk Editorial',
      location: 'Chettinad',
      date: 'September 2026',
      coverUrl: '/images/hero-1.jpg',
      description:
        'An editorial post-wedding shoot showcasing heirloom silks against warm earthy backdrops.',
      photos: [
        { id: 'p3-1', url: '/images/hero-1.jpg', caption: 'Classic silk portrait', sizeMB: 2.2 },
        { id: 'p3-2', url: '/images/wedding-candid.jpg', caption: 'Joyful laughter', sizeMB: 1.9 },
      ],
    },
    {
      id: 'pre-4',
      category: 'pre-post-wedding',
      coupleName: 'Manoj & Deepika',
      eventTitle: 'Garden Estate Couple Session',
      location: 'Madurai',
      date: 'August 2026',
      coverUrl: '/images/wedding-candid.jpg',
      description:
        'Playful, warm outdoor portraits celebrating the calm right after their big day.',
      photos: [
        { id: 'p4-1', url: '/images/wedding-candid.jpg', caption: 'Playful petal moment', sizeMB: 2.0 },
      ],
    },
    {
      id: 'pre-5',
      category: 'pre-post-wedding',
      coupleName: 'Santhosh & Pavithra',
      eventTitle: 'Heritage Evening Pre-Wedding',
      location: 'Theni',
      date: 'July 2026',
      coverUrl: '/images/hero-2.jpg',
      description:
        'Soft lamp glow and warm architectural tones framing a timeless romance.',
      photos: [
        { id: 'p5-1', url: '/images/hero-2.jpg', caption: 'Warm evening frame', sizeMB: 2.1 },
      ],
    },
    {
      id: 'pre-6',
      category: 'pre-post-wedding',
      coupleName: 'Naveen & Aishwarya',
      eventTitle: 'Tea Estate Post-Wedding',
      location: 'Munnar',
      date: 'June 2026',
      coverUrl: '/images/prewedding-outdoor.jpg',
      description:
        'Emerald hills and soft dusk light captured across two tranquil outdoor locations.',
      photos: [
        { id: 'p6-1', url: '/images/prewedding-outdoor.jpg', caption: 'Lush estate portrait', sizeMB: 1.9 },
      ],
    },
    {
      id: 'pre-7',
      category: 'pre-post-wedding',
      coupleName: 'Kiran & Soundarya',
      eventTitle: 'Golden Field Couple Walk',
      location: 'Dindigul',
      date: 'May 2026',
      coverUrl: '/images/hero-3.jpg',
      description:
        'Minimal, natural, and deeply cinematic outdoor pre-wedding frames.',
      photos: [
        { id: 'p7-1', url: '/images/hero-3.jpg', caption: 'Golden dusk', sizeMB: 1.8 },
      ],
    },
    {
      id: 'pre-8',
      category: 'pre-post-wedding',
      coupleName: 'Ashwin & Vaishnavi',
      eventTitle: 'Temple Courtyard Pre-Wedding',
      location: 'Rameshwaram',
      date: 'April 2026',
      coverUrl: '/images/packages-rings.jpg',
      description:
        'Subtle details, traditional attire, and serene morning light.',
      photos: [
        { id: 'p8-1', url: '/images/packages-rings.jpg', caption: 'Promise rings', sizeMB: 1.6 },
      ],
    },
    {
      id: 'pre-9',
      category: 'pre-post-wedding',
      coupleName: 'Vijay & Janani',
      eventTitle: 'Orchard Golden Hour Shoot',
      location: 'Madurai',
      date: 'March 2026',
      coverUrl: '/images/hero-1.jpg',
      description:
        'Warm skin tones, soft leaf bokeh, and effortless laughter in nature.',
      photos: [
        { id: 'p9-1', url: '/images/hero-1.jpg', caption: 'Close-up warmth', sizeMB: 2.0 },
      ],
    },
    {
      id: 'pre-10',
      category: 'pre-post-wedding',
      coupleName: 'Sathish & Nivetha',
      eventTitle: 'Breezy Dusk Post-Wedding',
      location: 'Ooty',
      date: 'February 2026',
      coverUrl: '/images/prewedding-outdoor.jpg',
      description:
        'Soft overcast charm with earthy color grading crafted to age gracefully.',
      photos: [
        { id: 'p10-1', url: '/images/prewedding-outdoor.jpg', caption: 'Ooty greenery', sizeMB: 2.1 },
      ],
    },
  ],
  films: [
    {
      id: 'film-1',
      title: 'A Temple Morning — Wedding Teaser',
      coupleName: 'Karthik & Reshma',
      location: 'Madurai',
      duration: '02:45',
      thumbnailUrl: '/images/hero-1.jpg',
      videoUrl: '',
      sizeMB: 64.2,
      description:
        'Direct-uploaded HD wedding teaser blending nadaswaram melodies, heartfelt vows, and joyful morning rituals.',
    },
    {
      id: 'film-2',
      title: 'Under Golden Skies — Reception Film',
      coupleName: 'Arjun & Divya',
      location: 'Coimbatore',
      duration: '03:20',
      thumbnailUrl: '/images/wedding-candid.jpg',
      videoUrl: '',
      sizeMB: 78.5,
      description:
        'A warm, rhythmic highlight film capturing every toast, petal shower, and dance floor smile.',
    },
    {
      id: 'film-3',
      title: 'Sacred Lamps — Chettinad Highlight',
      coupleName: 'Vignesh & Meera',
      location: 'Karaikudi',
      duration: '02:58',
      thumbnailUrl: '/images/hero-2.jpg',
      videoUrl: '',
      sizeMB: 59.8,
      description:
        'An atmospheric film shot across heritage courtyards glowing with brass lamps and jasmine.',
    },
    {
      id: 'film-4',
      title: 'Chasing Dusk — Pre-Wedding Reel',
      coupleName: 'Dinesh & Kavya',
      location: 'Kodaikanal',
      duration: '01:55',
      thumbnailUrl: '/images/hero-3.jpg',
      videoUrl: '',
      sizeMB: 41.0,
      description:
        'Misty pine forests and golden meadow silhouettes crafted into a short cinematic love story.',
    },
    {
      id: 'film-5',
      title: 'Two Hearts, One Story — Full Highlight',
      coupleName: 'Bharath & Swathi',
      location: 'Kodaikanal',
      duration: '04:10',
      thumbnailUrl: '/images/prewedding-outdoor.jpg',
      videoUrl: '',
      sizeMB: 91.4,
      description:
        'Our signature destination wedding film graded in timeless earthy olive and champagne gold tones.',
    },
  ],
  newbornGallery: [
    { id: 'nb-1', url: '/images/newborn-1.jpg', caption: 'Warm knit basket study', sizeMB: 1.8 },
    { id: 'nb-2', url: '/images/newborn-1.jpg', caption: 'Peaceful morning nap', sizeMB: 1.7 },
    { id: 'nb-3', url: '/images/newborn-1.jpg', caption: 'Soft diffused window light', sizeMB: 2.0 },
    { id: 'nb-4', url: '/images/newborn-1.jpg', caption: 'Earthy neutral wrap', sizeMB: 1.6 },
    { id: 'nb-5', url: '/images/newborn-1.jpg', caption: 'Timeless first week portrait', sizeMB: 1.9 },
    { id: 'nb-6', url: '/images/newborn-1.jpg', caption: 'Delicate studio frame', sizeMB: 1.5 },
  ],
  maternityGallery: [
    { id: 'mat-1', url: '/images/maternity-1.jpg', caption: 'Golden hour garden glow', sizeMB: 2.1 },
    { id: 'mat-2', url: '/images/maternity-1.jpg', caption: 'Champagne silk silhouette', sizeMB: 1.9 },
    { id: 'mat-3', url: '/images/maternity-1.jpg', caption: 'Serene outdoor portrait', sizeMB: 2.0 },
    { id: 'mat-4', url: '/images/maternity-1.jpg', caption: 'Warm foliage bokeh', sizeMB: 1.8 },
    { id: 'mat-5', url: '/images/maternity-1.jpg', caption: 'Graceful motherhood frame', sizeMB: 2.2 },
    { id: 'mat-6', url: '/images/maternity-1.jpg', caption: 'Evening sunlit portrait', sizeMB: 1.9 },
  ],
  packages: [
    {
      id: 'pkg-1',
      name: 'Essential Wedding',
      tagline: 'Ideal for intimate ceremonies & single-day celebrations',
      price: '₹65,000',
      features: [
        'Traditional Photography & Videography',
        '1 Candid Photographer (Full Muhurtham)',
        '100 Edited High-Resolution Highlights',
        'Premium 40-Sheet Layflat Album',
        'Direct Online Client Gallery Access',
      ],
    },
    {
      id: 'pkg-2',
      name: 'Signature Cinematic',
      tagline: 'Our most loved package for complete wedding storytelling',
      price: '₹1,25,000',
      featured: true,
      features: [
        '2 Candid Photographers & 2 Cinematographers',
        'Full Traditional Photo & 4K Video Coverage',
        'Complimentary Pre or Post Wedding Outdoor Shoot',
        '3–4 Minute Cinematic Wedding Highlight Film',
        '2 Luxury 50-Sheet Handcrafted Albums + Drone',
      ],
    },
    {
      id: 'pkg-3',
      name: 'Royal Destination',
      tagline: 'Multi-day grand weddings crafted with editorial artistry',
      price: '₹1,95,000',
      features: [
        'Complete Editorial Photo & Cinema Crew',
        'Engagement, Haldi, Muhurtham & Reception Coverage',
        'Dedicated Pre & Post Wedding Destination Session',
        'Teaser Reel + Full-Length Feature Wedding Film',
        '3 Heirloom Albums & Same-Day Preview Edit',
      ],
    },
  ],
  about: {
    eyebrow: 'ABOUT JIRU PHOTOGRAPHY',
    headline: 'Every Moment Has a Story. We Make It Last Forever.',
    description:
      'Welcome to JIRU PHOTOGRAPHY, a professional wedding photography brand based in Madurai, Tamil Nadu, capturing beautiful stories and unforgettable moments across Tamil Nadu. Founded and led by Sundar, our journey in the photography industry began in 2007. With years of hands-on experience and over 6 years of business experience, we have developed a passion for capturing weddings through creativity, emotion, and artistic storytelling.',
    imageUrl: '/images/about-photographer.jpg',
    stats: [
      { value: 'Since 2007', label: 'Photography Journey' },
      { value: '6+ Years', label: 'In Business' },
      { value: 'Madurai', label: 'Serving Across Tamil Nadu' },
    ],
  },
  testimonials: [
    {
      id: 'test-1',
      couple: 'Karthik & Reshma',
      location: 'Madurai',
      quote:
        '“JIRU Photography made our wedding memories truly special. The team was super professional, friendly, and the output was beyond our expectations!”',
      avatarUrl: '/images/hero-1.jpg',
      rating: 5,
    },
    {
      id: 'test-2',
      couple: 'Arjun & Divya',
      location: 'Coimbatore',
      quote:
        '“From our misty pre-wedding shoot to the final wedding film, every single frame feels warm, authentic, and timeless. We relive the day every time we open our album.”',
      avatarUrl: '/images/wedding-candid.jpg',
      rating: 5,
    },
    {
      id: 'test-3',
      couple: 'Dinesh & Kavya',
      location: 'Kodaikanal',
      quote:
        '“We loved how calm and natural they made us feel in front of the camera. Their attention to light, emotion, and traditional details is unmatched.”',
      avatarUrl: '/images/prewedding-outdoor.jpg',
      rating: 5,
    },
  ],
  contact: {
    studioName: 'JIRU PHOTOGRAPHY',
    tagline: 'Timeless Wedding, Outdoor, Newborn & Maternity Storytelling',
    phone: '+91 98765 43210',
    whatsapp: '919876543210',
    email: 'hello@jiruphotography.com',
    instagramHandle: '@jiruphotography',
    instagramUrl: 'https://instagram.com/jiruphotography',
    websiteUrl: 'https://www.google.com/maps?q=9.934417,78.0475',
    address: 'Madurai, Tamil Nadu, India (9°56\'03.9"N 78°02\'51.0"E)',
  },
};
