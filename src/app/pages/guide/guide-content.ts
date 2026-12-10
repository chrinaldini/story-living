// Guest Guide content for Story Living Lidingö.
// Recreated from the source guide; one entry per topic, deep-linkable at
// /guide/<slug> (the target for per-section QR codes). Rendered by the guide
// components using the site's shared design tokens.

export const GUIDE_CONTACT = {
  phone: '+46 8 572 391 20',
  phoneHref: 'tel:+46857239120',
  availability: 'Available 24/7 by phone',
  email: 'info.lidingo@storyliving.se',
  reservations: 'reservations@storyliving.se',
  address: 'Story Living Lidingö, Agavägen 11, Lidingö, Sweden',
  directions:
    'https://www.google.com/maps/dir/?api=1&destination=' +
    encodeURIComponent('Agavägen 11, 181 32 Lidingö, Sweden'),
};

export interface GuideBlock {
  k: 'lead' | 'para' | 'sub' | 'bullets' | 'steps' | 'fine' | 'keyval' | 'table' | 'links';
  text?: string;
  items?: string[];
  label?: string;
  value?: string;
  copy?: boolean;
  rows?: { service: string; note?: string; price: string }[];
  linkItems?: { label: string; href: string }[];
}

export interface GuideCategory {
  slug: string;
  title: string;
  icon: string;
  tagline: string;
  blocks: GuideBlock[];
  related?: string[];
  faq?: string[];
}

export const GUIDE_HOME = {
  eyebrow: 'Story Living Lidingö',
  title: 'Make yourself at home.',
  lead: 'Your own space. Your own pace. Everything you need for a comfortable stay is right here.',
  stats: [
    { label: 'Check-in from', value: '15:00' },
    { label: 'Check-out by', value: '11:00' },
    { label: 'Phone support', value: '24/7' },
  ],
  quickLinks: [
    { label: 'Wi-Fi', icon: 'wifi', slug: 'wifi' },
    { label: 'Check-in', icon: 'login', slug: 'check-in' },
    { label: 'Key cards', icon: 'badge', slug: 'check-in' },
    { label: 'Stovetop', icon: 'local_fire_department', slug: 'kitchen' },
    { label: 'Parking', icon: 'local_parking', slug: 'parking' },
    { label: 'Check-out', icon: 'logout', slug: 'check-out' },
  ],
  welcome: [
    'Welcome to Story Living Lidingö, where the independence of apartment living meets the convenience of a hotel. Whether you are here for a few nights, a business trip or an extended stay, we want you to feel right at home.',
    'Story Living is a self-service apartment hotel without an on-site reception. Our Guest Services team is available by phone 24 hours a day, seven days a week. On-site assistance is available during daytime hours.',
    'Settle in, explore the neighbourhood and make yourself at home.',
  ],
  // Order of the "Everything for your stay" grid.
  order: [
    'contact', 'check-in', 'payments', 'wifi', 'apartment', 'kitchen', 'heating',
    'tv', 'housekeeping', 'laundry', 'parking', 'waste', 'pets-families', 'check-out',
    'house-rules', 'longer-stays', 'prices', 'safety', 'getting-around', 'local',
  ],
};

export const GUIDE_GRID_LABELS: Record<string, string> = {
  contact: 'Guest Services',
  'check-in': 'Check-in & access',
  payments: 'Payments',
  wifi: 'Wi-Fi',
  apartment: 'Your apartment',
  kitchen: 'Kitchen & appliances',
  heating: 'Heating & ventilation',
  tv: 'TV & entertainment',
  housekeeping: 'Housekeeping',
  laundry: 'Laundry',
  parking: 'Parking & garage',
  waste: 'Waste & recycling',
  'pets-families': 'Pets & families',
  'check-out': 'Check-out',
  'house-rules': 'House rules',
  'longer-stays': 'Longer stays',
  prices: 'Additional services & pricing',
  safety: 'Safety & emergency',
  'getting-around': 'Getting around',
  local: 'Live like a local',
};

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    slug: 'wifi',
    title: 'Wi-Fi',
    icon: 'wifi',
    tagline: 'Complimentary Wi-Fi is available throughout your stay.',
    blocks: [
      { k: 'keyval', label: 'Password', value: 'BooBooLiving', copy: true },
      { k: 'para', text: 'If you are unsure which network to select or have trouble connecting, contact Guest Services.' },
    ],
    related: ['help', 'contact'],
  },
  {
    slug: 'check-in',
    title: 'Check-in & access',
    icon: 'login',
    tagline: 'Check-in from 15:00.',
    blocks: [
      { k: 'para', text: 'On your arrival day, you will receive an email with an online check-in link and the building entrance code.' },
      { k: 'para', text: 'You can start check-in online before arriving, but you must complete it at a self-service iPad in the lobby and create your apartment key card.' },
      { k: 'sub', text: 'Five steps to your apartment' },
      { k: 'steps', items: [
        'Enter the building using the code in your arrival email.',
        'Go to a self-service iPad in the lobby and follow the on-screen instructions.',
        'Settle any outstanding balance.',
        'If offered a choice of ready apartments, select one in your booked category.',
        'Create your key card and keep it with you when leaving the apartment.',
      ] },
      { k: 'sub', text: 'Key cards' },
      { k: 'bullets', items: [
        'Additional or replacement cards can be created at the lobby stations.',
        'Other entrances normally require a key card.',
        'If you have lost a card, contact Guest Services so we can assist with securing your apartment.',
      ] },
      { k: 'sub', text: 'Early and late arrival' },
      { k: 'para', text: 'Early check-in costs 200 SEK, subject to availability. It cannot be reserved or guaranteed in advance.' },
      { k: 'para', text: 'You may arrive after 15:00, including late at night. If arriving after midnight, contact us in advance so we can ensure your reservation remains active.' },
      { k: 'sub', text: 'Having trouble?' },
      { k: 'bullets', items: [
        'Missing arrival email? Contact us and we will resend it.',
        'If the iPad cannot find your reservation, the station is not working or you cannot enter, call us for remote assistance.',
      ] },
    ],
    related: ['payments', 'parking', 'help'],
  },
  {
    slug: 'payments',
    title: 'Payments',
    icon: 'credit_card',
    tagline: 'Story Living is cashless.',
    blocks: [
      { k: 'para', text: 'We accept most major payment cards, including Visa, Mastercard and American Express.' },
      { k: 'para', text: 'Any outstanding balance must be settled before check-in can be completed.' },
      { k: 'para', text: 'If the system requests payment and you believe your reservation has already been paid, contact Guest Services before paying again. We will review your reservation and assist you.' },
      { k: 'fine', items: ['We will never ask you to enter card details on this guide.'] },
    ],
    related: ['check-in', 'prices'],
  },
  {
    slug: 'apartment',
    title: 'Your apartment',
    icon: 'bed',
    tagline: "What you'll find in every apartment — and what to bring.",
    blocks: [
      { k: 'sub', text: 'Included' },
      { k: 'bullets', items: [
        'Beds with bed linen and towels',
        'Kitchen with cooking utensils',
        'Refrigerator, freezer, oven and microwave',
        'Induction stovetop, kettle and coffee machine',
        'Television',
        'Complimentary Wi-Fi',
        'Hand soap',
      ] },
      { k: 'sub', text: 'Not provided' },
      { k: 'bullets', items: [
        'Hairdryer',
        'Dishwasher',
        'Shampoo and shower gel',
        'Dishwashing liquid, dish brushes and kitchen towels',
      ] },
      { k: 'para', text: 'Bring your preferred toiletries and kitchen cleaning supplies.' },
      { k: 'para', text: 'An iron and ironing board are available in the laundry room. Extra pillows and duvets can be arranged during daytime hours on request.' },
      { k: 'sub', text: 'Apartment types' },
      { k: 'para', text: 'Studio apartments have a fold-down double bed; most also have a sofa bed. One-bedroom (Couple) and two-bedroom (Family) apartments are also available.' },
      { k: 'para', text: 'If travelling as three guests and requiring the sofa bed, an additional charge of 250 SEK per night applies. Contact us before arrival so we can prepare the apartment.' },
    ],
    related: ['kitchen', 'heating', 'tv', 'housekeeping'],
  },
  {
    slug: 'kitchen',
    title: 'Kitchen & appliances',
    icon: 'local_fire_department',
    tagline: 'Power up with your key card, then cook as at home.',
    blocks: [
      { k: 'para', text: 'Activate the electricity by inserting your apartment key card fully into the card holder in the hallway. This activates the lights, stovetop and other electrical equipment.' },
      { k: 'sub', text: 'Using the induction stovetop' },
      { k: 'steps', items: [
        'Check that the key card is fully inserted.',
        'Place an induction-compatible pot or pan on the cooking zone.',
        'Switch on the stovetop.',
        'Select the cooking zone and desired heat setting.',
      ] },
      { k: 'fine', items: [
        'Induction zones do not heat without suitable cookware.',
        'If the controls do not respond, check whether the child lock has been activated.',
        'There is no separate stovetop timer.',
      ] },
      { k: 'para', text: 'If the problem persists, contact Guest Services.' },
    ],
    related: ['apartment', 'help'],
  },
  {
    slug: 'heating',
    title: 'Heating & ventilation',
    icon: 'thermostat',
    tagline: 'Keep your apartment at a comfortable temperature.',
    blocks: [
      { k: 'para', text: 'The hallway thermostat controls the apartment temperature, excluding the bathroom. Adjust it and allow time for the temperature to change.' },
      { k: 'para', text: 'The building has central ventilation. Apartments do not have air conditioning.' },
      { k: 'para', text: 'Where available, windows or French balconies can be opened. Windows have child safety locks.' },
      { k: 'para', text: 'Complimentary fans can be arranged during daytime hours on request, subject to availability.' },
      { k: 'para', text: 'Contact us if your apartment remains too warm or too cold.' },
    ],
    related: ['apartment', 'help'],
  },
  {
    slug: 'tv',
    title: 'TV & entertainment',
    icon: 'tv',
    tagline: 'Swedish channels SVT1 and SVT2.',
    blocks: [
      { k: 'para', text: 'The televisions are not Smart TVs and do not have built-in streaming apps.' },
      { k: 'para', text: 'You may connect your own laptop using an HDMI cable brought with you. Connect the cable and select the corresponding HDMI input.' },
      { k: 'sub', text: 'TV not working?' },
      { k: 'para', text: 'Check that it is switched on and the correct input is selected. Contact Guest Services if the problem persists; on-site assistance can be arranged during daytime hours.' },
    ],
    related: ['apartment', 'help'],
  },
  {
    slug: 'housekeeping',
    title: 'Housekeeping',
    icon: 'cleaning_services',
    tagline: 'Fresh, tidy and looked after during your stay.',
    blocks: [
      { k: 'para', text: 'Complimentary housekeeping is provided once a week during extended stays, including a change of bed linen.' },
      { k: 'para', text: 'Our housekeeping team is normally on site approximately 09:00–16:00.' },
      { k: 'para', text: 'Additional cleaning can be arranged for 300 SEK per cleaning.' },
      { k: 'para', text: 'For fresh towels, bed linen or additional supplies, contact Guest Services; assistance can be arranged during daytime hours.' },
      { k: 'para', text: 'If you prefer a different cleaning day or time, contact us and we will do our best to accommodate your request. We require access to apartments at least once a week during extended stays.' },
      { k: 'para', text: 'For the cleaning schedule for your specific reservation, please contact Guest Services.' },
      { k: 'para', text: 'If you are not satisfied with the cleanliness of your apartment, please let us know as soon as possible so we can make things right.' },
    ],
    related: ['apartment', 'longer-stays', 'prices'],
  },
  {
    slug: 'laundry',
    title: 'Laundry',
    icon: 'local_laundry_service',
    tagline: 'Complimentary laundry, open 24 hours a day on the ground floor.',
    blocks: [
      { k: 'bullets', items: [
        'Two washing machines',
        'One tumble dryer',
        'One drying cabinet',
        'Iron and ironing board',
      ] },
      { k: 'para', text: 'No key card is required. Reserve a time on the booking board outside the laundry room.' },
      { k: 'sub', text: 'Please' },
      { k: 'bullets', items: [
        'Bring your own detergent — it can be purchased at a nearby supermarket.',
        'Follow the instructions in the laundry room.',
        'Remove your laundry when your reserved time ends.',
        'Leave the room tidy.',
      ] },
      { k: 'para', text: 'Contact Guest Services if a machine is not working.' },
    ],
    related: ['apartment', 'help'],
  },
  {
    slug: 'parking',
    title: 'Parking & garage',
    icon: 'local_parking',
    tagline: 'Indoor garage and two free outdoor spaces.',
    blocks: [
      { k: 'sub', text: 'Indoor garage' },
      { k: 'bullets', items: [
        '250 SEK per night',
        '150 SEK per night for stays longer than one month',
      ] },
      { k: 'para', text: 'Reserve through the property website or contact Guest Services.' },
      { k: 'para', text: 'You must complete a separate check-in for your garage reservation at a lobby iPad and create a separate garage key card.' },
      { k: 'steps', items: [
        'The garage entrance is next to the main hotel entrance.',
        'Use the garage card to enter, then park in any available space.',
        'To exit, press the button by the garage door.',
      ] },
      { k: 'fine', items: [
        'Garage access ends at 11:00 on departure day.',
        'No electric vehicle charging is available.',
      ] },
      { k: 'sub', text: 'Outdoor parking' },
      { k: 'para', text: 'Two complimentary outdoor parking spaces are available outside the property, first come, first served. They cannot be reserved or guaranteed. If they are occupied, contact us about garage availability.' },
    ],
    related: ['check-in', 'prices'],
  },
  {
    slug: 'waste',
    title: 'Waste & recycling',
    icon: 'recycling',
    tagline: 'The waste room is on the ground floor and unlocked for guests.',
    blocks: [
      { k: 'bullets', items: [
        'Dispose of household rubbish regularly and follow the sorting instructions in the room.',
        'A rubbish bag is provided in your apartment; more can be requested.',
        'Please remove all rubbish before checking out.',
      ] },
      { k: 'para', text: 'If the waste room is full or needs attention, contact Guest Services.' },
    ],
    related: ['check-out', 'help'],
  },
  {
    slug: 'pets-families',
    title: 'Pets & families',
    icon: 'pets',
    tagline: 'Four-legged guests and little ones are welcome.',
    blocks: [
      { k: 'sub', text: 'Pets' },
      { k: 'para', text: 'Pets are welcome for 200 SEK per night per apartment, whether you bring one or two pets. Maximum two pets per apartment.' },
      { k: 'para', text: 'Please ensure pets do not disturb other guests and avoid leaving them unattended for extended periods.' },
      { k: 'sub', text: 'Families' },
      { k: 'bullets', items: [
        'Complimentary baby cots are available on request, subject to availability. Contact us before arrival.',
        'A limited number of extra beds are available for 250 SEK per night, subject to availability and apartment suitability.',
        'Please arrange additional sleeping requirements before arrival.',
        'High chairs are not available.',
      ] },
    ],
    related: ['house-rules', 'prices'],
  },
  {
    slug: 'check-out',
    title: 'Check-out',
    icon: 'logout',
    tagline: 'Check-out by 11:00.',
    blocks: [
      { k: 'para', text: 'Complete check-out at a lobby iPad: review your bill, settle any outstanding balance and update your receipt details.' },
      { k: 'para', text: 'If you do not check out manually, your reservation is automatically checked out at 11:00.' },
      { k: 'sub', text: 'Before you leave' },
      { k: 'bullets', items: [
        'Wash used dishes',
        'Remove remaining food from the refrigerator and kitchen cupboards',
        'Take rubbish to the waste room',
        'Collect all your belongings',
        'Return key cards to the key-card box or the green mailbox next to the lobby iPads',
      ] },
      { k: 'para', text: 'No need to remove bed linen or gather towels. We appreciate your help leaving the apartment tidy. An additional cleaning fee may apply if excessive cleaning is required.' },
      { k: 'sub', text: 'Good to know' },
      { k: 'bullets', items: [
        'Receipts can be sent digitally — contact Guest Services for assistance.',
        'Late check-out and luggage storage are not available.',
        'Left something behind? Contact us with your reservation details, apartment number and a description.',
      ] },
    ],
    related: ['waste', 'house-rules', 'help'],
  },
  {
    slug: 'house-rules',
    title: 'House rules',
    icon: 'gavel',
    tagline: 'A few simple rules so everyone can feel at home.',
    blocks: [
      { k: 'sub', text: 'Quiet hours 22:00–06:00' },
      { k: 'para', text: 'Keep noise to a minimum and respect your neighbours.' },
      { k: 'sub', text: 'No smoking' },
      { k: 'para', text: 'Smoking is prohibited throughout the building, including on French balconies and through open windows. Smoke outside, away from entrances and open windows; there is no designated smoking area.' },
      { k: 'fine', items: ['A fee of 3,000 SEK applies for indoor smoking.'] },
      { k: 'sub', text: 'Visitors and shared spaces' },
      { k: 'para', text: 'Visitors are welcome provided they respect the house rules and do not disturb others. Please leave shared facilities clean and tidy.' },
    ],
    related: ['check-out', 'pets-families'],
  },
  {
    slug: 'longer-stays',
    title: 'Longer stays',
    icon: 'calendar_month',
    tagline: 'Stay a little longer. Live a little more.',
    blocks: [
      { k: 'para', text: 'We offer attractive rates for stays of one month or longer.' },
      { k: 'para', text: 'Extend your stay by making an additional reservation online or contacting Guest Services, subject to availability.' },
      { k: 'para', text: 'Weekly housekeeping and linen changes are provided during extended stays.' },
      { k: 'sub', text: 'Good to know' },
      { k: 'bullets', items: [
        'There is a shared mailbox — no individual mailboxes. Story Living does not accept responsibility for mail or parcels.',
        'Additional storage and dedicated bicycle storage are not available.',
      ] },
    ],
    related: ['housekeeping', 'parking'],
  },
  {
    slug: 'prices',
    title: 'Additional services & pricing',
    icon: 'receipt_long',
    tagline: 'Transparent prices for extras during your stay.',
    blocks: [
      { k: 'table', rows: [
        { service: 'Early check-in', note: 'Subject to availability', price: '200 SEK' },
        { service: 'Indoor garage', price: '250 SEK / night' },
        { service: 'Indoor garage, stays longer than one month', price: '150 SEK / night' },
        { service: 'Pets (maximum two per apartment)', price: '200 SEK / night per apartment' },
        { service: 'Extra housekeeping', price: '300 SEK / cleaning' },
        { service: 'Extra bed or third-guest sofa bed', note: 'Subject to availability', price: '250 SEK / night' },
        { service: 'Baby cot', note: 'On request', price: 'Complimentary' },
        { service: 'Laundry', note: 'Bring your own detergent', price: 'Complimentary' },
        { service: 'Wi-Fi', price: 'Complimentary' },
        { service: 'Fan', note: 'On request', price: 'Complimentary' },
        { service: 'Outdoor parking', note: 'Two spaces, cannot be reserved', price: 'Complimentary' },
      ] },
      { k: 'sub', text: 'Fees' },
      { k: 'table', rows: [
        { service: 'Smoking indoors', price: '3,000 SEK' },
        { service: 'Excessive cleaning required', price: 'An additional fee may apply' },
      ] },
      { k: 'fine', items: ['Paid extras are subject to availability where applicable. This guide does not take payments.'] },
    ],
    related: ['payments', 'parking', 'pets-families'],
  },
  {
    slug: 'safety',
    title: 'Safety & emergency',
    icon: 'emergency',
    tagline: 'Emergency services: 112.',
    blocks: [
      { k: 'links', linkItems: [
        { label: 'Call 112 — emergency', href: 'tel:112' },
        { label: 'Property assistance +46 8 572 391 20', href: 'tel:+46857239120' },
      ] },
      { k: 'sub', text: 'If the fire or evacuation alarm sounds' },
      { k: 'bullets', items: [
        'Leave the apartment and the building if the escape route is safe.',
        'Follow the marked emergency exits and use the stairs, not the elevators.',
        'If smoke or fire blocks your escape, do not enter the smoke. Call 112 and follow the emergency services’ instructions.',
        'Wait outside in a safe location, keeping clear of emergency vehicles.',
        'Do not re-enter until authorised.',
      ] },
      { k: 'para', text: 'Please familiarise yourself with the posted evacuation plan and emergency exits.' },
    ],
    related: ['contact'],
  },
  {
    slug: 'getting-around',
    title: 'Getting around',
    icon: 'directions_transit',
    tagline: 'Your starting point: Story Living Lidingö, Agavägen 11, Lidingö.',
    blocks: [
      { k: 'para', text: 'Explore Stockholm by public transport. Use the official SL journey planner for current routes, departures and ticket information.' },
      { k: 'para', text: 'For airport travel, check the official Arlanda airport website and SL for current connections.' },
      { k: 'links', linkItems: [
        { label: 'SL journey planner', href: 'https://sl.se/en' },
        { label: 'Stockholm Arlanda Airport', href: 'https://www.swedavia.com/arlanda/' },
        { label: 'Directions to the property', href: GUIDE_CONTACT.directions },
      ] },
    ],
    related: ['local', 'parking'],
  },
  {
    slug: 'local',
    title: 'Live like a local',
    icon: 'explore',
    tagline: 'Make the most of your stay on Lidingö.',
    blocks: [
      { k: 'fine', items: ['These links open map searches around Agavägen 11 — they are not hotel recommendations.'] },
      { k: 'sub', text: 'Everyday essentials' },
      { k: 'links', linkItems: [
        { label: 'Supermarkets nearby', href: 'https://www.google.com/maps/search/supermarket/@59.3626,18.1356,15z' },
        { label: 'Pharmacies nearby', href: 'https://www.google.com/maps/search/pharmacy/@59.3626,18.1356,15z' },
      ] },
      { k: 'sub', text: 'Eat & drink' },
      { k: 'links', linkItems: [
        { label: 'Cafés nearby', href: 'https://www.google.com/maps/search/cafe/@59.3626,18.1356,15z' },
        { label: 'Restaurants nearby', href: 'https://www.google.com/maps/search/restaurant/@59.3626,18.1356,15z' },
      ] },
      { k: 'sub', text: 'Explore & unwind' },
      { k: 'links', linkItems: [
        { label: 'Gyms nearby', href: 'https://www.google.com/maps/search/gym/@59.3626,18.1356,15z' },
        { label: 'Waterfront walks', href: 'https://www.google.com/maps/search/waterfront+walk+Lidingö' },
        { label: 'Lidingö municipality', href: 'https://www.lidingo.se/' },
      ] },
      { k: 'sub', text: 'Health advice' },
      { k: 'para', text: 'For non-emergency healthcare advice in Sweden, call 1177 or visit 1177.se. In an emergency, call 112.' },
      { k: 'links', linkItems: [{ label: '1177 — healthcare guide', href: 'https://www.1177.se/' }] },
    ],
    related: ['getting-around'],
  },
  {
    slug: 'contact',
    title: 'Guest Services',
    icon: 'support_agent',
    tagline: "We're never more than a phone call away.",
    blocks: [
      { k: 'para', text: 'You can also contact us through your Guest Portal or Booking.com messages.' },
      { k: 'para', text: 'For urgent assistance, please call rather than sending an email or message.' },
      { k: 'para', text: 'Our team assists remotely. On-site assistance, housekeeping and maintenance are available during daytime hours only.' },
      { k: 'keyval', label: 'Address', value: GUIDE_CONTACT.address, copy: true },
      { k: 'links', linkItems: [{ label: 'Get directions', href: GUIDE_CONTACT.directions }] },
      { k: 'fine', items: ['For emergencies requiring police, ambulance or fire services, call 112.'] },
    ],
  },
];

// "Something not working?" — quick-question index.
export const GUIDE_HELP = {
  slug: 'help',
  title: 'Something not working?',
  icon: 'help',
  tagline: 'Quick answers to common questions. For anything urgent, call us right away — any time, day or night.',
  questions: [
    "I can't enter the building.",
    "I haven't received my arrival email.",
    "The check-in iPad isn't working or cannot find my reservation.",
    'Can I arrive after midnight?',
    'Can I check in early?',
    "I'm being asked to pay again.",
    "My key card isn't working.",
    "I've lost my key card.",
    'Can I have more than one key card?',
    'There is no electricity.',
    "The stovetop isn't heating.",
    'My apartment is too warm.',
    'My apartment is too cold.',
    "Wi-Fi isn't working.",
    "The TV isn't working.",
    'Can I watch Netflix?',
    "My apartment isn't clean.",
    'I need more towels, pillows, duvets or supplies.',
    'There is no hot water.',
    "My garage card doesn't work.",
    "The laundry machine isn't working.",
    'The waste room is full.',
    "I'm disturbed by noise.",
    'Is there a hairdryer?',
    'Can I leave my luggage?',
    'Can I check out late?',
    'How do I get a receipt?',
    'I left something behind.',
    'Can I extend my stay?',
  ],
  footer: 'Phone support is available 24/7. On-site assistance is available during daytime hours only.',
};

export function findCategory(slug: string): GuideCategory | undefined {
  return GUIDE_CATEGORIES.find((c) => c.slug === slug);
}
