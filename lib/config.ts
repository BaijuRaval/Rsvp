// Change your wedding details here. Everything below is SAMPLE data.
export const wedding = {
  // Real photos: put files in /public and set photo, e.g. '/photos/groom.jpg'.
  couplePhoto: '',
  groom: { name: 'Aarav', family: 'Son of Mr. & Mrs. Mehta', photo: '' },
  bride: { name: 'Diya', family: 'Daughter of Mr. & Mrs. Shah', photo: '' },
  date: '2027-02-16T19:00:00+05:30',
  city: 'Ahmedabad',
  events: [
    { name: 'Haldi', icon: '✿', start: '2027-02-14T10:00:00+05:30', place: 'Family Home, Ahmedabad', text: 'Turmeric, marigolds and plenty of laughter.' },
    { name: 'Mehndi', icon: '❦', start: '2027-02-14T16:00:00+05:30', place: 'Family Home, Ahmedabad', text: 'Henna, songs and an easy afternoon together.' },
    { name: 'Sangeet', icon: '♫', start: '2027-02-15T19:00:00+05:30', place: 'Lotus Lawn, Ahmedabad', text: 'A night of music, dance and family performances.' },
    { name: 'Wedding', icon: '❖', start: '2027-02-16T19:00:00+05:30', place: 'Lotus Lawn, Ahmedabad', text: 'The pheras under the mandap, with your blessings.' },
    { name: 'Reception', icon: '✦', start: '2027-02-17T19:00:00+05:30', place: 'Lotus Lawn, Ahmedabad', text: 'Dinner and good wishes for the newlyweds.' },
  ],
  hashtag: '#AaravWedsDiya',
  quote: 'Two hearts, one journey, tied with a sacred thread and a garland of flowers.',
  // Gallery: replace with your own photos (put files in /public).
  photos: [
    { src: '/video/couple.jpg', caption: 'Together' },
    { src: '/art/couple.webp', caption: 'Our day' },
    { src: '/art/mandap.webp', caption: 'The mandap' },
    { src: '/video/door.jpg', caption: 'Welcome' },
    { src: '/art/bride.webp', caption: 'The bride' },
    { src: '/art/groom.webp', caption: 'The groom' },
  ],
  // WhatsApp number for RSVP replies, digits with country code. Empty = nothing is sent.
  whatsapp: '919586439106',
};
export const day = (iso: string) => new Intl.DateTimeFormat('en-IN', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
export const calendar = (e: { name: string; start: string; place: string }) => {
  const f = (t: number) => new Date(t).toISOString().replace(/[-:]|\.\d{3}/g, '');
  const s = Date.parse(e.start);
  return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.name)}&dates=${f(s)}/${f(s + 3 * 3600e3)}&location=${encodeURIComponent(e.place)}`;
};
export const directions = (place: string) => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
export const date = (iso: string) => new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric', timeZone: 'Asia/Kolkata' }).format(new Date(iso));
export const clock = (iso: string) => new Intl.DateTimeFormat('en-IN', { hour: 'numeric', minute: '2-digit', hour12: true, timeZone: 'Asia/Kolkata' }).format(new Date(iso)).toUpperCase();
