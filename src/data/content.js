// All copy is from the source site (docs/source-audit/data/site-content.json), condensed, never invented.
import images from './images.json';

export const img = (name) => images[name];

export const brand = {
  name: 'Shanti Boutique Retreat',
  phone: '+62 812-3906-7733',
  phoneHref: 'tel:+6281239067733',
  whatsapp: '6281239067733',
  email: 'info@shantiboutiqueretreat.com',
  address: 'Jl. Yeh Gangga III, Sudimara, Kec. Tabanan, Kab. Tabanan 82115, Bali, Indonesia',
  addressShort: 'Jl. Yeh Gangga III, Sudimara, Tabanan, Bali',
  maps: 'https://maps.app.goo.gl/zhaytbeWBfWYZgBE7',
  socials: [
    { label: 'Instagram', href: 'https://www.instagram.com/shantiboutiqueretreat/', icon: 'instagram' },
    { label: 'Facebook', href: 'https://www.facebook.com/shantiboutiqueretreat', icon: 'facebook' },
    { label: 'TikTok', href: 'https://www.tiktok.com/@shantiboutiqueretreat', icon: 'tiktok' },
    { label: 'YouTube', href: 'https://www.youtube.com/channel/UCrhmSIQUZxWZpdpe2je0Zrw', icon: 'youtube' },
    { label: 'Tripadvisor', href: 'https://www.tripadvisor.co.id/Hotel_Review-g25831013-d27146085-Reviews-Shanti_Boutique_Retreat-Sudimara_Bali.html', icon: 'tripadvisor' },
  ],
};

export const nav = [
  { id: 'shanti', label: 'Shanti' },
  { id: 'immersions', label: 'Immersions' },
  { id: 'practices', label: 'Practices' },
  { id: 'stay', label: 'Stay' },
  { id: 'plan', label: 'Plan your visit' },
];

export const topics = [
  'Stay',
  'Immersion 1 – 3 days',
  'Immersion 2 – 5 days',
  'Immersion 3 – 7 days',
  'Private Immersion',
  'Host your own retreat',
  'Shala Spa – 60 minutes',
  'Shala Spa – 90 minutes',
  'Shala Spa – 120 minutes',
  'Healing Flow with Toekik',
  'Yoga schedule',
  'Guest activities',
  'General question',
];

export const hero = {
  title: ['Sunrise', 'Shanti', 'Sunset'],
  line: 'Where your personal transformation begins on the day that feels right for you.',
  slides: [
    { key: 'sunrise', label: 'Sunrise', image: 'hero/sunrise', alt: 'Sunrise over the rice fields seen from Sunshine Kitchen at Shanti' },
    { key: 'shala', label: 'Yoga Shala', image: 'hero/shala', alt: 'The bamboo-roofed Yoga Shala with a flower mandala and rice-field views' },
    { key: 'room', label: 'Rooms', image: 'hero/room', alt: 'A Shanti room with arched wall niches and a king-sized bed' },
    { key: 'sunset', label: 'Sunset', image: 'hero/sunset', alt: 'Sunset over the fields around Shanti' },
  ],
  facts: ['3, 5 & 7 day immersions', 'Begin on any day', 'Five rooms, adults only', '850 m to Yeh Gangga Beach'],
};

export const shanti = {
  title: ['A story of transformation and ', 'courage'],
  intro:
    'A unique haven in Bali where you can truly immerse yourself in tranquillity, self-discovery and growth. Unlike traditional retreats that limit your experience to fixed dates, Shanti allows you to begin whenever you are ready.',
  quote: 'I sold everything I owned and prepared to move to Bali without a clear plan, trusting my intuition to guide me.',
  founder: 'Shannon Divall, founder',
  story: [
    'I grew up in Canada, surrounded by a beautiful home, a loving community, and a seemingly fulfilling life. Yet, deep inside, I felt a restlessness, as if my soul was calling for something greater.',
    'In December 2019, I visited Bali for the first time, and the moment I arrived, I knew this was where I was meant to be.',
    'Bali became my teacher, offering me the perfect challenges and lessons for my personal growth.',
    'Today, Shanti is the embodiment of that vision. Every corner of this retreat has been crafted with love and intention.',
  ],
  community:
    'From the very beginning we’ve been committed to empowering the local community by inviting talented villagers to join our team and share their unique gifts with our guests.',
  people: [
    { name: 'Julia', role: 'Slow flow & restorative', image: 'people/julia', bio: 'Her Slow Flow, Meditation, and Restorative Yoga practices offer a quiet rhythm where breath, awareness, and movement merge into presence.', topic: 'Yoga schedule' },
    { name: 'Rini', role: 'Vinyasa flow', image: 'people/rini', bio: 'Rini combines alignment, breathwork, and mindfulness to create a safe space for people of all levels to explore their practice.', topic: 'Yoga schedule' },
    { name: 'Toekik', role: 'Healing flow', image: 'people/toekik', bio: 'Our in-house Balinese healer shows you how to discover deeper layers of your soul through the 7 elements of Bali energies, palm reading & cleansing.', topic: 'Healing Flow with Toekik' },
  ],
};

export const immersions = {
  intro: 'No fixed dates or rigid schedules here – your Immersion begins when you are ready to take that leap.',
  included: [
    'Luxury Feng Shui accommodation',
    'Pick up at airport or current location in Bali',
    '2 nourishing meals per day & unlimited water',
    'All practices on the schedule (yoga, workshops, ceremonies, etc)',
    'One cleansing ceremony with our in-house Balinese healer, Toekik',
    'One 60 or 90-minute Balinese massage',
    'Guided nature walks',
    'Cultural learnings + other Shanti surprises',
  ],
  note: 'Breakfast and lunch are served by Sunshine Kitchen, with 20% off all other orders during your stay.',
  packages: [
    { key: 'three', name: 'Immersion 1', days: '3 days', nights: '2 nights', single: '13', double: '18', image: 'immersions/three', topic: 'Immersion 1 – 3 days', alt: 'Toekik guiding a cleansing ceremony with a guest' },
    { key: 'five', name: 'Immersion 2', days: '5 days', image: 'immersions/five', topic: 'Immersion 2 – 5 days', single: '20', double: '28', alt: 'Bolsters and a flower mandala laid out in the Yoga Shala' },
    { key: 'seven', name: 'Immersion 3', days: '7 days', image: 'immersions/seven', topic: 'Immersion 3 – 7 days', single: '26', double: '37', alt: 'A group practising yoga in the open-air shala' },
  ],
  extras: [
    {
      key: 'private',
      title: 'Private immersion',
      image: 'immersions/private',
      alt: 'A guest seated in meditation in the shala overlooking the fields',
      text: 'Reserve the entire space at Shanti for your very own private Immersion, meticulously tailored to meet your group’s needs and healing journey.',
      cta: 'Contact us',
      topic: 'Private Immersion',
    },
    {
      key: 'host',
      title: 'Host your own retreat',
      image: 'immersions/host',
      alt: 'The bamboo yoga shala at Shanti, ready for a group retreat',
      text: 'Up to 10 guests across five serene rooms, a dedicated yoga or movement space, nourishing daily meals and full staff support. Priced per day.',
      cta: 'Enquire about hosting',
      topic: 'Host your own retreat',
    },
  ],
};

export const practices = {
  title: ['A day at ', 'Shanti'],
  line: 'From a super-charged sunrise to an aurora sunset over Mount Batukaru, every practice follows the light of the day.',
  items: [
    {
      key: 'walk', time: 'Sunrise', t: 0.06, title: 'Guided nature morning walk', image: 'practices/walk',
      alt: 'Guests walking a path through the jungle at Yeh Gangga',
      detail: 'Wander through lush greenery and along the black-sand shore of Yeh Gangga as the first light of dawn illuminates the landscape.',
      topic: 'Guest activities',
    },
    {
      key: 'yoga', time: 'Morning', t: 0.24, title: 'Yoga & meditation', image: 'practices/yoga',
      alt: 'The Yoga Shala under its bamboo roof with views of the rice fields',
      detail: 'Under a bamboo roof with views of the ocean, rice fields and Batukaru mountain. Hatha with Nathalie on Monday at 9:30 am, slow flow with Julia, vinyasa with Rini.',
      topic: 'Yoga schedule',
    },
    {
      key: 'healing', time: 'Late morning', t: 0.38, title: 'Healing flow with Toekik', image: 'practices/healing',
      alt: 'Healer Toekik standing in a beam of light',
      detail: 'A master practitioner of traditional Balinese healing arts: energy protection, palm reading and cleansing.',
      topic: 'Healing Flow with Toekik',
    },
    {
      key: 'kitchen', time: 'Midday', t: 0.5, title: 'Sunshine Kitchen', image: 'practices/kitchen',
      alt: 'Colourful smoothie bowls from Sunshine Kitchen',
      detail: 'Plant-based, locally sourced, high vibrational food in an open-air bamboo restaurant. Open daily 7:00 am – 9:00 pm.',
      topic: 'General question',
    },
    {
      key: 'cacao', time: 'Afternoon', t: 0.63, title: 'Cacao ceremony', image: 'practices/cacao',
      alt: 'Hands holding a cup of ceremonial cacao',
      detail: 'Deepen your connection with yourself and others through sacred elixirs, together in the shala.',
      topic: 'General question',
    },
    {
      key: 'spa', time: 'Afternoon', t: 0.76, title: 'Shala Spa', image: 'practices/spa',
      alt: 'The Shala Spa massage room open to the rice fields',
      detail: 'Traditional Balinese massage, every day 9 AM – 8 PM, booked one day in advance.',
      prices: [['60 min', 'IDR 300.000'], ['90 min', 'IDR 400.000'], ['120 min', 'IDR 650.000']],
      topic: 'Shala Spa – 60 minutes',
    },
    {
      key: 'tanahlot', time: 'Sunset', t: 0.94, title: 'Tanah Lot temple excursion', image: 'practices/tanahlot',
      alt: 'Tanah Lot temple on its rock surrounded by waves',
      detail: 'Marvel at the temple’s silhouette against the setting sun and experience a traditional Balinese Kecak dance performance.',
      topic: 'Guest activities',
    },
  ],
};

export const stay = {
  lead: 'Peaceful, airy rooms with a king-sized bed that can be separated into two twins, and a personal open-air rain shower looking onto the garden.',
  chips: ['Pool suite access', 'King or Hollywood twin', 'Open-air tropical shower', 'Air conditioning', 'Bathrobes & slippers', 'Kettle & coffee press', 'Fast Wi-Fi', 'Daily housekeeping'],
  lists: [
    { title: 'Suite features', items: ['Pool Suite Access', '1 King Size Bed / Hollywood Twin', 'Ensuite Bathroom', 'Separate Tropical Standing Shower', 'Water Heater', 'Dressing Table', 'Wardrobe', 'Air Conditioning', 'Sofa Fusion'] },
    { title: 'Suite amenities', items: ['Safety Deposit Box', 'Toiletries', 'Towels', 'Bathrobes', 'Slippers', 'Hairdryer', 'Electric Kettle', 'Complimentary Bottled Water'] },
    { title: 'Services', items: ['Guest Services Agent', '24-Hour Staff on Duty', 'Daily Housekeeping', 'Laundry & Dry Cleaning', 'In-Room Dining', 'Airport Transfers', 'Excursions'] },
    { title: 'Facilities', items: ['Lobby', 'Restaurant', 'Bar', 'Yoga Shala', 'Spa', 'Free Wi-Fi', 'Parking Space', 'Suites Pool', 'Public Pool'] },
  ],
  gallery: [
    { key: 'rooms', label: 'Rooms', count: 10, order: [1, 2, 4, 3, 8, 9] },
    { key: 'nature', label: 'Nature around Shanti', count: 14, order: [2, 1, 5, 4, 10, 12] },
    { key: 'kitchen', label: 'Sunshine Kitchen', count: 11, order: [1, 3, 4, 10, 6, 7] },
    { key: 'pool', label: 'Pool access suite', count: 15, order: [1, 2, 4, 6, 3, 15] },
    { key: 'wellbeing', label: 'Wellbeing', count: 10, order: [6, 1, 3, 10, 2, 7] },
    { key: 'artworks', label: 'Artworks, lobby & associates', count: 10, order: [1, 2, 3, 9, 7, 6] },
  ],
};

export const plan = {
  location: 'Nestled near Yeh Gangga Beach on Bali’s southwest coast, famed for its rugged coastline and black sands, a serene escape from the bustling tourist spots.',
  distances: [
    ['Ngurah Rai Airport', '70 min', '30 km'],
    ['Canggu, Berawa, Pererenan', '28 min', '12 km'],
    ['Yeh Gangga Beach', '3 min', '850 m'],
    ['Tanah Lot Temple', '21 min', '9 km'],
    ['Ubud', '68 min', '33 km'],
    ['Seminyak, Kuta, Legian', '55 min', '21 km'],
    ['Jati Luwih Rice Terrace', '60 min', '32 km'],
    ['Sanur', '75 min', '34 km'],
    ['Jimbaran', '80 min', '35 km'],
    ['Nusa Dua', '80 min', '39 km'],
  ],
  faq: [
    {
      key: 'stay', label: 'Your stay', items: [
        ['What time is check-in and check-out?', 'Check-in is from 2 pm until 11 pm and check-out is at 11 am. But don’t worry! You can still enjoy your lunch or take part in practices in our Yoga Shala with an extra charge.'],
        ['What are the facilities in the rooms?', 'We provide a minifridge, AC, coffee & tea, unlimited purified water, sleek robes, toiletries, hair dryer & iron available upon request, fluffy towels & cozy bedding.'],
        ['Is there a TV in the room?', 'We don’t have any TV in the rooms as we encourage pure presence and connection. We have fast wifi available to be accessed from everywhere in the property.'],
        ['Do you provide toiletries?', 'We provide shampoo, conditioner & body wash, and bug spray for the evenings. We don’t provide sun screen, so we recommend you bring your own.'],
        ['Is laundry service available?', 'We do not have on site laundry but we are happy to send it out for you!'],
      ],
    },
    {
      key: 'immersions', label: 'Immersions', items: [
        ['Are the retreats available only for 3, 5 and 7 days?', 'You can also extend your stay based on availability, or book how many nights you want and build your own retreat package from the a la carte book with all of our immersion practices.'],
        ['Is the food included in the price?', 'Breakfast and lunch are included in our immersion packages. Dinner is not included, but you get 20% off any orders at Sunshine Kitchen.'],
        ['Do I have to attend all the practices?', 'No, you can choose to show up in your time and space, because we want you to honour yourself. Practices you skip are not refunded.'],
        ['Is there any spa treatment included?', 'Yes, a Balinese massage is included in the package. If you desire more, our therapists are there to offer it to you for an extra charge.'],
      ],
    },
    {
      key: 'getting', label: 'Getting here', items: [
        ['Do you provide any pick ups?', 'We offer convenient pickups from anywhere you arrive, whether it’s the airport or another hotel, for a nominal fee. Drivers can take you to your next destination for an additional charge.'],
        ['How close is Shanti to the airport?', 'Around 70 minutes by car (30 km), depending on the traffic and the hours you arrive.'],
        ['Is Shanti close to the ocean?', 'Yes, Yeh Gangga Beach is 850 m away, about 3 minutes. There are also bikes available to rent.'],
        ['What should I bring?', 'A raincoat, light clothes for summer, your bathing suit, yoga clothes and your high vibes! We do not provide any medications, so please come prepared for your own personal needs.'],
      ],
    },
    {
      key: 'policies', label: 'Policies', items: [
        ['Do you have any refund policies?', 'Upon booking, we require a 40% non refundable deposit. You are allowed to change the date 1 time only, subject to availability. Please email info@shantiboutiqueretreat.com for any changes.'],
        ['Is Shanti adults only?', 'Yes. All guests must be 18 years or older and identification may be required at check-in. Quiet hours are 10 PM to 8 AM, and only registered guests are allowed on the premises.'],
        ['Do you allow pets?', 'We do love the community animals walking around the property, but unfortunately we do not allow personal pets.'],
        ['Do you sell alcohol on the property?', 'Of course! Guests may consume alcohol responsibly in designated areas. Smoking is only allowed in designated outdoor areas.'],
      ],
    },
  ],
};

export const contact = {
  title: ['Let’s ', 'connect'],
  lead: 'We’re here to guide you on your path to inner peace. Share your inquiries, special requests, or simply say hello.',
  note: 'Immersions start on any day you choose. A 40% non-refundable deposit secures your booking.',
};
