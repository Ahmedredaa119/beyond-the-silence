// All spacecraft shown on the site.
// `model` matches a 3D builder in src/three/models.js.
// `image` (optional): drop a real photo into /public/images/spacecraft/ and set the path
// here — the card will use it instead of the rendered 3D thumbnail.

export const CATEGORIES = [
  { id: 'all', label: 'All' },
  { id: 'probe', label: 'Space Probes' },
  { id: 'telescope', label: 'Telescopes' },
  { id: 'shuttle', label: 'Space Shuttles' },
  { id: 'lunar', label: 'Lunar Missions' },
  { id: 'rover', label: 'Rovers' },
];

export const STATUS = {
  active: { label: 'Still active', tone: 'green' },
  interstellar: { label: 'In interstellar space', tone: 'cyan' },
  museum: { label: 'Retired to a museum', tone: 'amber' },
  ended: { label: 'Mission ended', tone: 'red' },
  left: { label: 'Left on the Moon', tone: 'amber' },
};

export const SPACECRAFT = [
  {
    id: 'voyager-1',
    name: 'Voyager 1',
    model: 'voyager',
    category: 'probe',
    years: '1977 – today',
    launch: 'September 5, 1977',
    status: 'interstellar',
    tagline: 'The farthest human-made object ever.',
    short: 'A tiny explorer that visited Jupiter and Saturn, then kept going — all the way out of our Sun’s bubble.',
    purpose: 'Fly past Jupiter and Saturn and study their moons, rings and storms up close.',
    overview:
      'Voyager 1 was launched in 1977 to take a “grand tour” of the giant planets. It flew past Jupiter in 1979 and Saturn in 1980. Then it just kept flying, faster than a bullet, for almost 50 years.',
    discoveries: [
      'Found active volcanoes on Io, one of Jupiter’s moons — the first ones seen beyond Earth.',
      'Showed that Saturn’s rings have complex structure, with thin “braided” rings.',
      'Took the famous “Pale Blue Dot” photo of Earth from 6 billion km away (1990).',
      'Became the first spacecraft to enter interstellar space in August 2012.',
    ],
    afterMission:
      'Voyager 1 is still talking to Earth! It is now more than 24 billion km away. Its radio messages take over 22 hours to reach us. Engineers turn off instruments one by one to save power from its nuclear battery.',
    funFact: 'It carries a Golden Record with sounds and pictures of Earth — a message for anyone who finds it.',
    stats: [
      { label: 'Mass', value: '722 kg' },
      { label: 'Speed', value: '~61,000 km/h' },
      { label: 'Power', value: 'Nuclear (RTG)' },
    ],
  },
  {
    id: 'voyager-2',
    name: 'Voyager 2',
    model: 'voyager',
    category: 'probe',
    years: '1977 – today',
    launch: 'August 20, 1977',
    status: 'interstellar',
    tagline: 'The only visitor to Uranus and Neptune.',
    short: 'The twin of Voyager 1 — and the only spacecraft that has ever visited all four giant planets.',
    purpose: 'Explore Jupiter, Saturn, Uranus and Neptune on one long journey.',
    overview:
      'Voyager 2 actually launched 16 days before Voyager 1. It used a rare lineup of the planets to swing from one giant planet to the next, like a cosmic slingshot.',
    discoveries: [
      'The only spacecraft to fly past Uranus (1986) and Neptune (1989).',
      'Discovered 10 new moons around Uranus and found its strange tilted magnetic field.',
      'Spotted the “Great Dark Spot”, a giant storm on Neptune.',
      'Entered interstellar space in November 2018.',
    ],
    afterMission:
      'Voyager 2 is still flying and sending science back to Earth. It is more than 20 billion km away, heading out among the stars.',
    funFact: 'It also carries a copy of the Golden Record.',
    stats: [
      { label: 'Mass', value: '722 kg' },
      { label: 'Planets visited', value: '4' },
      { label: 'Power', value: 'Nuclear (RTG)' },
    ],
  },
  {
    id: 'hubble',
    name: 'Hubble Telescope',
    model: 'hubble',
    category: 'telescope',
    years: '1990 – today',
    launch: 'April 24, 1990',
    status: 'active',
    tagline: 'A telescope above the clouds.',
    short: 'A school-bus-sized telescope orbiting Earth that has taken some of the most famous pictures of the universe.',
    purpose: 'Look deep into space without Earth’s blurry air getting in the way.',
    overview:
      'Hubble was carried to space by the Space Shuttle Discovery. Astronauts visited it five times to repair and upgrade it — the first visit, in 1993, fixed a tiny mistake in its mirror.',
    discoveries: [
      'Helped measure the age of the universe: about 13.8 billion years.',
      'Helped show that the universe is expanding faster and faster.',
      'Found that most big galaxies have a supermassive black hole in the middle.',
      'Its “Deep Field” images revealed thousands of galaxies in a tiny patch of sky.',
    ],
    afterMission:
      'Hubble is still working today, circling Earth about every 95 minutes. One day its orbit will get too low and it will need to be safely brought down.',
    funFact: 'Hubble travels about 27,000 km/h — it could cross the USA in about 10 minutes.',
    stats: [
      { label: 'Length', value: '13.2 m' },
      { label: 'Mirror', value: '2.4 m' },
      { label: 'Orbit', value: '~540 km high' },
    ],
  },
  {
    id: 'space-shuttle',
    name: 'Space Shuttle',
    model: 'shuttle',
    category: 'shuttle',
    years: '1981 – 2011',
    launch: 'April 12, 1981 (first flight)',
    status: 'museum',
    tagline: 'The first reusable spaceship.',
    short: 'A spaceplane that launched like a rocket and landed like a glider — 135 missions in 30 years.',
    purpose: 'Carry astronauts and big cargo to orbit, then come back and fly again.',
    overview:
      'NASA built five shuttles that flew in space: Columbia, Challenger, Discovery, Atlantis and Endeavour. They launched satellites, repaired Hubble and helped build the International Space Station.',
    discoveries: [
      'Launched and repaired the Hubble Space Telescope.',
      'Carried most of the parts used to build the International Space Station.',
      'Flew more than 350 different people to space.',
      'Ran thousands of science experiments in microgravity.',
    ],
    afterMission:
      'The shuttles retired in 2011. Discovery, Atlantis and Endeavour are now in museums where you can visit them. Challenger and Columbia were lost in accidents, and their crews are remembered as heroes.',
    funFact: 'The shuttle was covered in about 24,000 heat-shield tiles to survive coming back through the air.',
    stats: [
      { label: 'Missions', value: '135' },
      { label: 'Orbiters', value: '5' },
      { label: 'Length', value: '37 m' },
    ],
  },
  {
    id: 'apollo-lm',
    name: 'Apollo Lunar Module',
    model: 'lunarModule',
    category: 'lunar',
    years: '1969 – 1972',
    launch: 'July 16, 1969 (Apollo 11)',
    status: 'left',
    tagline: 'The spacecraft that landed humans on the Moon.',
    short: 'A spider-shaped lander that carried two astronauts down to the Moon’s surface — and back up again.',
    purpose: 'Land astronauts on the Moon and launch them back to the orbiting command ship.',
    overview:
      'On July 20, 1969, the Lunar Module “Eagle” landed with Neil Armstrong and Buzz Aldrin. It had two parts: the bottom half stayed on the Moon as a launch pad, and the top half flew the astronauts back up.',
    discoveries: [
      'Six Lunar Modules landed 12 astronauts on the Moon between 1969 and 1972.',
      'Astronauts brought back 382 kg of Moon rocks and soil.',
      'Moon rocks showed the Moon probably formed after a giant impact with early Earth.',
    ],
    afterMission:
      'The bottom halves of all six landers are still sitting on the Moon today. Most top halves crashed back into the Moon on purpose — but Apollo 10’s “Snoopy” is still orbiting the Sun!',
    funFact: 'The walls of the Lunar Module were in some places as thin as a few sheets of paper.',
    stats: [
      { label: 'Crew', value: '2' },
      { label: 'Height', value: '7 m' },
      { label: 'Landings', value: '6' },
    ],
  },
  {
    id: 'curiosity',
    name: 'Curiosity Rover',
    model: 'curiosity',
    category: 'rover',
    years: '2011 – today',
    launch: 'November 26, 2011',
    status: 'active',
    tagline: 'A science lab on wheels — on Mars.',
    short: 'A car-sized robot that has been driving across Mars since 2012, searching for clues about life.',
    purpose: 'Find out if Mars ever had the right conditions for tiny living things.',
    overview:
      'Curiosity landed in Gale Crater on August 6, 2012, lowered gently by a rocket-powered “sky crane”. It has been climbing a 5 km tall mountain called Mount Sharp ever since.',
    discoveries: [
      'Found that Gale Crater once held a lake of fresh water.',
      'Discovered organic molecules — some of the building blocks of life — in old rocks.',
      'Measured radiation on Mars to help keep future astronauts safe.',
    ],
    afterMission:
      'Curiosity is still exploring! It is powered by a nuclear battery, so it does not need sunlight like solar-powered rovers.',
    funFact: 'Curiosity has a laser on its head that can zap rocks from 7 meters away to see what they are made of.',
    stats: [
      { label: 'Mass', value: '899 kg' },
      { label: 'Wheels', value: '6' },
      { label: 'Top speed', value: '~0.14 km/h' },
    ],
  },
  {
    id: 'cassini',
    name: 'Cassini',
    model: 'cassini',
    category: 'probe',
    years: '1997 – 2017',
    launch: 'October 15, 1997',
    status: 'ended',
    tagline: 'Saturn’s explorer for 13 years.',
    short: 'A huge probe that orbited Saturn, dropped a lander on its moon Titan, and ended with a brave final dive.',
    purpose: 'Study Saturn, its rings and its many moons from orbit.',
    overview:
      'Cassini reached Saturn in 2004 and carried the Huygens probe from the European Space Agency, which landed on Titan in 2005 — the farthest landing ever made.',
    discoveries: [
      'Found giant geysers of water shooting out of the moon Enceladus.',
      'Discovered lakes and seas of liquid methane on Titan.',
      'Watched a giant storm wrap all the way around Saturn.',
    ],
    afterMission:
      'In 2017 Cassini was almost out of fuel. To protect moons that might have life, NASA steered it into Saturn, where it burned up like a meteor — sending data until the very end.',
    funFact: 'Cassini made 294 orbits around Saturn.',
    stats: [
      { label: 'Mass', value: '5,712 kg' },
      { label: 'Orbits', value: '294' },
      { label: 'Height', value: '6.8 m' },
    ],
  },
  {
    id: 'new-horizons',
    name: 'New Horizons',
    model: 'newHorizons',
    category: 'probe',
    years: '2006 – today',
    launch: 'January 19, 2006',
    status: 'active',
    tagline: 'The first visit to Pluto.',
    short: 'A piano-sized probe that zoomed past Pluto in 2015 and showed us its giant icy heart.',
    purpose: 'Take the first close-up look at Pluto and objects in the far-away Kuiper Belt.',
    overview:
      'New Horizons was one of the fastest spacecraft ever launched. After 9.5 years of travel it flew past Pluto on July 14, 2015.',
    discoveries: [
      'Found a huge heart-shaped glacier of nitrogen ice on Pluto.',
      'Saw mountains of water ice as tall as the Rockies.',
      'Flew past Arrokoth in 2019 — the most distant object ever explored up close.',
    ],
    afterMission:
      'New Horizons is still flying through the Kuiper Belt and studying the outer solar system. One day it will leave the solar system, like the Voyagers.',
    funFact: 'It carries a small amount of the ashes of Clyde Tombaugh, the astronomer who discovered Pluto.',
    stats: [
      { label: 'Mass', value: '478 kg' },
      { label: 'Trip to Pluto', value: '9.5 years' },
      { label: 'Power', value: 'Nuclear (RTG)' },
    ],
  },
  {
    id: 'jwst',
    name: 'James Webb Telescope',
    model: 'jwst',
    category: 'telescope',
    years: '2021 – today',
    launch: 'December 25, 2021',
    status: 'active',
    tagline: 'A golden eye that sees heat from the first galaxies.',
    short: 'The biggest space telescope ever, with a golden mirror and a sunshield as big as a tennis court.',
    purpose: 'See the very first galaxies and look at the air of faraway planets using infrared light.',
    overview:
      'Webb unfolded itself in space like origami and now sits 1.5 million km from Earth. Its sunshield keeps the mirror colder than −220 °C so it can see faint heat from far away.',
    discoveries: [
      'Found some of the most distant galaxies ever seen.',
      'Detected carbon dioxide in the air of a planet around another star.',
      'Took super-sharp infrared pictures of nebulas where stars are born.',
    ],
    afterMission:
      'Webb is just getting started! It has enough fuel for many years of science.',
    funFact: 'Its mirror is made of 18 gold-coated hexagons — like a honeycomb.',
    stats: [
      { label: 'Mirror', value: '6.5 m' },
      { label: 'Sunshield', value: '21 × 14 m' },
      { label: 'Distance', value: '1.5 million km' },
    ],
  },
];

export const findCraft = (id) => SPACECRAFT.find((c) => c.id === id);
