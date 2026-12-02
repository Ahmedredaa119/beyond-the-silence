// Timeline, facts, quiz, team and credits content.

export const TIMELINE = [
  {
    year: '1958',
    title: 'NASA is born',
    model: 'rocket',
    era: 'past',
    short: 'The United States creates NASA to explore space peacefully.',
    details:
      'NASA officially opened on October 1, 1958. Its job: explore the air and space for the benefit of everyone. Just a few months earlier, the first American satellite, Explorer 1, discovered belts of radiation around Earth.',
    craft: null,
  },
  {
    year: '1969',
    title: 'Apollo 11 lands on the Moon',
    model: 'lunarModule',
    era: 'past',
    short: 'Neil Armstrong and Buzz Aldrin become the first humans to walk on the Moon.',
    details:
      'On July 20, 1969, the Lunar Module “Eagle” touched down in the Sea of Tranquility. About 600 million people watched on TV as Armstrong stepped out and said: “That’s one small step for man, one giant leap for mankind.”',
    craft: 'apollo-lm',
  },
  {
    year: '1977',
    title: 'Voyager 1 & 2 launch',
    model: 'voyager',
    era: 'past',
    short: 'Two twin probes begin a grand tour of the giant planets.',
    details:
      'The Voyagers used a rare alignment of the planets that happens only once every 175 years. Today both are in interstellar space — the farthest human-made objects ever.',
    craft: 'voyager-1',
  },
  {
    year: '1990',
    title: 'Hubble Space Telescope',
    model: 'hubble',
    era: 'past',
    short: 'A giant telescope is placed above Earth’s blurry air.',
    details:
      'Space Shuttle Discovery carried Hubble into orbit. After astronauts fixed its mirror in 1993, Hubble started sending back stunning, crystal-clear images of galaxies, nebulas and planets.',
    craft: 'hubble',
  },
  {
    year: '1997',
    title: 'Mars Pathfinder',
    model: 'rover',
    era: 'past',
    short: 'Sojourner becomes the first rover to drive on Mars.',
    details:
      'Pathfinder bounced onto Mars inside giant airbags on July 4, 1997. Its little rover, Sojourner — about the size of a microwave oven — studied rocks near the landing site for almost three months.',
    craft: null,
  },
  {
    year: '2004',
    title: 'Spirit & Opportunity',
    model: 'rover',
    era: 'past',
    short: 'Twin rovers find signs that Mars once had water.',
    details:
      'The rovers were planned to work for 90 days. Spirit worked for more than 6 years, and Opportunity kept driving for almost 15 years, covering more than a marathon’s distance on Mars!',
    craft: null,
  },
  {
    year: '2011',
    title: 'Curiosity launches',
    model: 'curiosity',
    era: 'past',
    short: 'A nuclear-powered science lab heads to Mars.',
    details:
      'Curiosity landed in 2012 using a daring “sky crane” and discovered that Gale Crater once held a freshwater lake — a place where tiny life could have lived.',
    craft: 'curiosity',
  },
  {
    year: '2021',
    title: 'James Webb Telescope',
    model: 'jwst',
    era: 'past',
    short: 'The most powerful space telescope ever unfolds in deep space.',
    details:
      'Launched on December 25, 2021, Webb travelled 1.5 million km to its home in space and unfolded its golden mirror and tennis-court-sized sunshield.',
    craft: 'jwst',
  },
  {
    year: 'Now',
    title: 'The journey continues',
    model: 'astronaut',
    era: 'present',
    short: 'Rovers on Mars, probes to icy moons, and plans to return humans to the Moon.',
    details:
      'Right now the Perseverance rover is collecting Mars samples, Europa Clipper is flying toward Jupiter’s icy moon Europa, and the Artemis program is preparing to send astronauts back to the Moon. And the Voyagers are still out there, whispering home.',
    craft: null,
  },
];

export const FACT_CATEGORIES = ['All', 'Planets', 'Spacecraft', 'Deep Space', 'NASA Missions'];

export const FACTS = [
  {
    category: 'Planets',
    planet: 'saturn',
    title: 'Saturn could float',
    fact: 'Saturn is less dense than water.',
    more: 'Saturn is mostly hydrogen and helium gas. If you had a bathtub big enough, Saturn would float in it! It also has more than 140 known moons.',
  },
  {
    category: 'Planets',
    planet: 'venus',
    title: 'A day longer than a year',
    fact: 'One day on Venus lasts longer than its whole year.',
    more: 'Venus spins very slowly: one rotation takes 243 Earth days, but it goes around the Sun in only 225 Earth days.',
  },
  {
    category: 'Planets',
    planet: 'jupiter',
    title: 'A storm older than your great-grandparents',
    fact: 'Jupiter’s Great Red Spot is a storm wider than Earth.',
    more: 'People have watched this giant storm for more than 150 years. Its winds blow faster than any hurricane on Earth.',
  },
  {
    category: 'Planets',
    planet: 'mars',
    title: 'The tallest volcano',
    fact: 'Mars has a volcano almost 3 times taller than Mount Everest.',
    more: 'Olympus Mons is about 22 km tall and as wide as some countries. It is the tallest known volcano in the solar system.',
  },
  {
    category: 'Spacecraft',
    planet: 'probe',
    title: 'A message in a bottle',
    fact: 'The Voyagers carry a Golden Record.',
    more: 'The records hold greetings in 55 languages, music from around the world, and sounds like rain, laughter and a baby crying — a message from Earth to the stars.',
  },
  {
    category: 'Spacecraft',
    planet: 'probe',
    title: 'Older than your parents’ phones',
    fact: 'Voyager’s computers have less memory than a digital watch.',
    more: 'Each Voyager has only about 70 kilobytes of memory — yet engineers still send them new commands almost 50 years later.',
  },
  {
    category: 'Spacecraft',
    planet: 'mars',
    title: 'A rover that sings',
    fact: 'Curiosity hummed “Happy Birthday” to itself on Mars.',
    more: 'On August 5, 2013, one year after landing, Curiosity used vibrations from its sample tool to play the tune. It was the first song played on another planet by a robot.',
  },
  {
    category: 'Spacecraft',
    planet: 'probe',
    title: 'Faster than a bullet',
    fact: 'Parker Solar Probe is the fastest object ever built.',
    more: 'While swooping close to the Sun, it reaches about 690,000 km/h — fast enough to fly from Cairo to New York in about 50 seconds!',
  },
  {
    category: 'Deep Space',
    planet: 'galaxy',
    title: 'Looking back in time',
    fact: 'When you look at stars, you see the past.',
    more: 'Light takes time to travel. The light from the Andromeda Galaxy left it about 2.5 million years ago — before humans existed!',
  },
  {
    category: 'Deep Space',
    planet: 'sun',
    title: 'A million Earths',
    fact: 'About 1.3 million Earths could fit inside the Sun.',
    more: 'The Sun is a medium-sized star. Some stars, like Betelgeuse, are so big they would swallow Mars’ orbit.',
  },
  {
    category: 'Deep Space',
    planet: 'galaxy',
    title: 'Silent space',
    fact: 'Space is completely silent.',
    more: 'Sound needs air or water to travel. In the vacuum of space there is nothing to carry it — that is why we call this project Beyond the Silence.',
  },
  {
    category: 'Deep Space',
    planet: 'blackhole',
    title: 'Light can’t escape',
    fact: 'Nothing can escape a black hole — not even light.',
    more: 'In 2019 scientists took the first picture of a black hole’s shadow, in a galaxy 55 million light-years away.',
  },
  {
    category: 'NASA Missions',
    planet: 'moon',
    title: 'Footprints forever',
    fact: 'Astronauts’ footprints on the Moon can last for millions of years.',
    more: 'The Moon has no wind or rain to wipe them away. Only tiny meteorites slowly change the surface.',
  },
  {
    category: 'NASA Missions',
    planet: 'earth',
    title: 'Sunrise every 90 minutes',
    fact: 'Astronauts on the Space Station see 16 sunrises a day.',
    more: 'The International Space Station circles Earth about every 90 minutes at 28,000 km/h, so crews see a sunrise or sunset about every 45 minutes.',
  },
  {
    category: 'NASA Missions',
    planet: 'mars',
    title: 'A helicopter on Mars',
    fact: 'NASA flew a helicopter on another planet.',
    more: 'Ingenuity made the first powered flight on another world in 2021. It was planned for 5 flights but completed 72!',
  },
  {
    category: 'NASA Missions',
    planet: 'pluto',
    title: 'Pluto has a heart',
    fact: 'New Horizons found a giant heart on Pluto.',
    more: 'The heart-shaped region, called Tombaugh Regio, is a glacier of frozen nitrogen about 1,600 km wide.',
  },
];

export const QUIZ = [
  {
    q: 'Which spacecraft is the farthest human-made object from Earth?',
    options: ['Hubble Telescope', 'Voyager 1', 'Curiosity Rover', 'The Moon'],
    answer: 1,
    explain: 'Voyager 1 is more than 24 billion km away, in interstellar space.',
  },
  {
    q: 'What year did Apollo 11 land the first humans on the Moon?',
    options: ['1958', '1977', '1969', '1990'],
    answer: 2,
    explain: 'The Lunar Module “Eagle” landed on July 20, 1969.',
  },
  {
    q: 'Why was Hubble placed in space instead of on a mountain?',
    options: [
      'It was too big for any mountain',
      'To get above Earth’s blurry air',
      'To be closer to the stars',
      'So astronauts could live in it',
    ],
    answer: 1,
    explain: 'Earth’s atmosphere makes stars twinkle and blur. From space, Hubble sees much sharper.',
  },
  {
    q: 'Which planet did Cassini study for 13 years?',
    options: ['Mars', 'Jupiter', 'Neptune', 'Saturn'],
    answer: 3,
    explain: 'Cassini orbited Saturn from 2004 to 2017.',
  },
  {
    q: 'What powers the Curiosity rover?',
    options: ['Solar panels', 'A nuclear battery (RTG)', 'Gasoline', 'Wind turbines'],
    answer: 1,
    explain: 'Curiosity uses heat from decaying plutonium to make electricity, day and night.',
  },
  {
    q: 'How many missions did the Space Shuttle fly?',
    options: ['35', '135', '1,000', '12'],
    answer: 1,
    explain: 'The shuttles flew 135 missions between 1981 and 2011.',
  },
  {
    q: 'What did New Horizons discover on Pluto?',
    options: ['A huge heart-shaped glacier', 'An ocean of lava', 'Rings like Saturn', 'A forest'],
    answer: 0,
    explain: 'The heart-shaped Tombaugh Regio is made of frozen nitrogen ice.',
  },
  {
    q: 'What happened to Cassini at the end of its mission?',
    options: [
      'It came back to Earth',
      'It landed on Titan',
      'It dove into Saturn on purpose',
      'It is still orbiting Saturn',
    ],
    answer: 2,
    explain: 'NASA steered Cassini into Saturn to protect moons that might have life.',
  },
  {
    q: 'The James Webb Telescope mostly sees which kind of light?',
    options: ['X-rays', 'Infrared (heat)', 'Radio waves', 'Only visible light'],
    answer: 1,
    explain: 'Webb sees infrared light, which lets it look through dust and see the first galaxies.',
  },
  {
    q: 'Why is space silent?',
    options: [
      'Astronauts wear earmuffs',
      'There is no air to carry sound',
      'Stars absorb the sound',
      'It is too cold for sound',
    ],
    answer: 1,
    explain: 'Sound needs a material like air to travel through. Space is almost empty.',
  },
];

export const TEAM = [
  {
    name: 'Ahmed Reda',
    role: 'Front-End Developer (React.js) & UI/UX Designer',
    tagline: 'Building Modern, Responsive & User-Centered Web Applications.',
    // Put your photo at public/images/team/ahmed-reda.jpg (square, ~600×600).
    photo: '/images/team/ahmed-reda.jpg',
    links: {
      github: 'https://github.com/Ahmedredaa119',
      linkedin: 'https://www.linkedin.com/in/ahmed-reda187/',
      email: 'mailto:ahmed765re@gmail.com',
      whatsapp: 'https://wa.me/201062370792',
    },
    emailText: 'ahmed765re@gmail.com',
  },
];

export const SOURCES = [
  { label: 'NASA Science', url: 'https://science.nasa.gov' },
  { label: 'NASA Jet Propulsion Laboratory', url: 'https://www.jpl.nasa.gov' },
  { label: 'Voyager Mission', url: 'https://science.nasa.gov/mission/voyager/' },
  { label: 'NASA Image & Video Library', url: 'https://images.nasa.gov' },
  { label: 'NASA Space Apps Challenge', url: 'https://www.spaceappschallenge.org' },
];
