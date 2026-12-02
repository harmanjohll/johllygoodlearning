/* Charades word bank. Original list, written for a Singapore family with children aged 6 and up.
   Public domain stories only (fairy tales, fables, folk legends, nursery rhymes). No brand names.
   Young: every entry has an emoji picture so early readers can act it.
   Each entry is [word, emoji]; the emoji is optional above Young.
   Exposed as window.CHARADES_WORDS: a flat array of { w, e, c, l } (word, emoji, category, level). */
(function () {
  'use strict';
  const BANK = {
    young: {
      animals: [
        ['Cat', '🐱'], ['Dog', '🐶'], ['Elephant', '🐘'], ['Monkey', '🐒'], ['Snake', '🐍'], ['Frog', '🐸'],
        ['Bird', '🐦'], ['Fish', '🐟'], ['Rabbit', '🐰'], ['Lion', '🦁'], ['Kangaroo', '🦘'], ['Penguin', '🐧'],
        ['Chicken', '🐔'], ['Duck', '🦆'], ['Horse', '🐴'], ['Cow', '🐮'], ['Pig', '🐷'], ['Crab', '🦀'],
        ['Butterfly', '🦋'], ['Bee', '🐝'], ['Tiger', '🐯'], ['Bear', '🐻'], ['Turtle', '🐢'], ['Owl', '🦉'],
        ['Giraffe', '🦒'], ['Shark', '🦈'], ['Spider', '🕷️'], ['Mouse', '🐭'],
      ],
      actions: [
        ['Swimming', '🏊'], ['Running', '🏃'], ['Sleeping', '😴'], ['Brushing your teeth', '🪥'], ['Eating with chopsticks', '🥢'],
        ['Dancing', '💃'], ['Crying', '😢'], ['Laughing', '😂'], ['Clapping', '👏'], ['Waving goodbye', '👋'],
        ['Kicking a ball', '⚽'], ['Riding a bicycle', '🚲'], ['Climbing a tree', '🌳'], ['Reading a book', '📖'],
        ['Singing', '🎤'], ['Sneezing', '🤧'], ['Yawning', '🥱'], ['Fishing', '🎣'], ['Bouncing a ball', '🏀'],
        ['Flying a kite', '🪁'], ['Washing your hands', '🧼'], ['Drinking water', '🥤'], ['Painting a picture', '🎨'],
        ['Taking a photo', '📷'], ['Hugging', '🤗'], ['Cartwheel', '🤸'], ['Blowing bubbles', '🫧'],
      ],
      food: [
        ['Banana', '🍌'], ['Ice cream', '🍦'], ['Pizza', '🍕'], ['Apple', '🍎'], ['Watermelon', '🍉'], ['Egg', '🥚'],
        ['Noodles', '🍜'], ['Rice', '🍚'], ['Birthday cake', '🎂'], ['Bread', '🍞'], ['Carrot', '🥕'], ['Corn', '🌽'],
        ['Popcorn', '🍿'], ['Spaghetti', '🍝'], ['Lollipop', '🍭'], ['Milk', '🥛'], ['Cookie', '🍪'], ['Grapes', '🍇'],
        ['Pineapple', '🍍'], ['Sandwich', '🥪'], ['Burger', '🍔'], ['Chocolate', '🍫'], ['Orange', '🍊'],
        ['Strawberry', '🍓'], ['Cheese', '🧀'], ['Doughnut', '🍩'],
      ],
      jobs: [
        ['Doctor', '🩺'], ['Teacher', '🧑‍🏫'], ['Firefighter', '🧑‍🚒'], ['Police officer', '👮'], ['Chef', '🧑‍🍳'],
        ['Farmer', '🧑‍🌾'], ['Pilot', '🧑‍✈️'], ['Astronaut', '🧑‍🚀'], ['Dentist', '🦷'], ['Bus driver', '🚌'],
        ['Artist', '🧑‍🎨'], ['Rock star', '🎸'], ['Postman', '📬'], ['Builder', '👷'], ['Nurse', '🧑‍⚕️'],
        ['Magician', '🎩'], ['Clown', '🤡'], ['Footballer', '🥅'], ['Mechanic', '🔧'], ['Scientist', '🧑‍🔬'],
        ['Hairdresser', '💇'], ['Baker', '🥖'], ['Lifeguard', '🛟'], ['Photographer', '📸'], ['Gardener', '🌻'],
        ['Superhero', '🦸'], ['King', '🤴'], ['Queen', '👸'],
      ],
      places: [
        ['Umbrella', '☂️'], ['Telephone', '☎️'], ['Car', '🚗'], ['Train', '🚆'], ['Aeroplane', '✈️'], ['Boat', '⛵'],
        ['Rocket', '🚀'], ['Beach', '🏖️'], ['Playground', '🛝'], ['Castle', '🏰'], ['House', '🏠'], ['Clock', '🕰️'],
        ['Balloon', '🎈'], ['Rainbow', '🌈'], ['Snowman', '⛄'], ['Guitar', '🎸'], ['Drum', '🥁'], ['Scissors', '✂️'],
        ['Bed', '🛏️'], ['Door', '🚪'], ['Ladder', '🪜'], ['Tent', '⛺'], ['Television', '📺'], ['Robot', '🤖'],
        ['Moon', '🌙'], ['Sun', '☀️'], ['Volcano', '🌋'], ['Glasses', '👓'],
      ],
      stories: [
        ['The Three Little Pigs', '🐷'], ['Little Red Riding Hood', '🐺'], ['Goldilocks and the Three Bears', '🐻'],
        ['Jack and the Beanstalk', '🌱'], ['Cinderella', '👠'], ['Sleeping Beauty', '🌹'], ['Snow White', '🍎'],
        ['The Gingerbread Man', '🍪'], ['The Tortoise and the Hare', '🐢'], ['The Ugly Duckling', '🦢'],
        ['Humpty Dumpty', '🥚'], ['Rapunzel', '🗼'], ['The Frog Prince', '🐸'], ['Puss in Boots', '👢'],
        ['The Three Billy Goats Gruff', '🐐'], ['Hansel and Gretel', '🍬'], ['The Little Mermaid', '🧜‍♀️'],
        ['The Lion and the Mouse', '🦁'], ['The Boy Who Cried Wolf', '🐑'], ['Pinocchio', '🤥'],
        ['Aladdin and the Magic Lamp', '🪔'], ['The Emperor\'s New Clothes', '👑'], ['The Elves and the Shoemaker', '👞'],
        ['Twinkle Twinkle Little Star', '⭐'], ['Old MacDonald Had a Farm', '🚜'], ['Jack and Jill', '🪣'],
        ['Hey Diddle Diddle', '🐄'],
      ],
    },

    family: {
      animals: [
        ['Octopus', '🐙'], ['Crocodile', '🐊'], ['Peacock', '🦚'], ['Flamingo', '🦩'], ['Gorilla', '🦍'], ['Sloth', '🦥'],
        ['Bat', '🦇'], ['Jellyfish', '🪼'], ['Squirrel', '🐿️'], ['Hedgehog', '🦔'], ['Camel', '🐫'], ['Zebra', '🦓'],
        ['Panda', '🐼'], ['Koala', '🐨'], ['Dolphin', '🐬'], ['Whale', '🐳'], ['Snail', '🐌'], ['Mosquito', '🦟'],
        ['Cicak (house lizard)', '🦎'], ['Orangutan', '🦧'], ['Otter', '🦦'], ['Parrot', '🦜'], ['Ostrich'], ['Seahorse'],
        ['Chameleon'], ['Scorpion', '🦂'], ['Hippopotamus', '🦛'], ['Rhinoceros', '🦏'], ['Deer', '🦌'], ['Wolf', '🐺'],
        ['Goat', '🐐'], ['Eagle', '🦅'],
      ],
      actions: [
        ['Badminton', '🏸'], ['Table tennis', '🏓'], ['Bowling', '🎳'], ['Skateboarding', '🛹'], ['Surfing', '🏄'],
        ['Ice skating', '⛸️'], ['Skiing', '⛷️'], ['Boxing', '🥊'], ['Archery', '🏹'], ['Weightlifting', '🏋️'],
        ['Juggling', '🤹'], ['Rowing a boat', '🚣'], ['Doing push ups', '💪'], ['Yoga', '🧘'], ['Golf', '⛳'],
        ['Karate', '🥋'], ['Scuba diving', '🤿'], ['Horse riding', '🏇'], ['Hula hooping'], ['Tug of war'],
        ['Playing chess', '♟️'], ['Taking a selfie', '🤳'], ['Blowing out candles', '🕯️'], ['Ironing clothes'],
        ['Hanging laundry on a bamboo pole'], ['Building a sandcastle'], ['Wrapping a present', '🎁'],
        ['Changing a light bulb', '💡'], ['Walking the dog', '🐕'], ['Sepak takraw'], ['Shooting a hoop'],
        ['Playing the piano', '🎹'],
      ],
      food: [
        ['Chicken rice', '🍗'], ['Durian'], ['Satay', '🍢'], ['Roti prata'], ['Ice kachang', '🍧'], ['Laksa'],
        ['Kaya toast'], ['Chilli crab'], ['Dumplings', '🥟'], ['Sushi', '🍣'], ['Hot dog', '🌭'], ['Pancakes', '🥞'],
        ['Popiah'], ['Bubble tea', '🧋'], ['Curry puff'], ['Mooncake', '🥮'], ['Fried egg', '🍳'], ['Coconut', '🥥'],
        ['Mango', '🥭'], ['Candyfloss'], ['Spring roll'], ['Taco', '🌮'], ['Rambutan'], ['Prawn', '🦐'],
        ['Lemon', '🍋'], ['Fishball noodles'], ['Nasi lemak'], ['Chilli pepper', '🌶️'], ['Jelly'],
        ['Hot chocolate', '☕'], ['Steamboat', '🍲'],
      ],
      jobs: [
        ['Hawker'], ['Taxi driver', '🚕'], ['Lion dancer'], ['Librarian', '📚'], ['Judge', '⚖️'], ['Zookeeper'],
        ['Plumber', '🪠'], ['Pianist'], ['Referee'], ['Waiter'], ['Cashier'], ['Tailor', '🧵'], ['Carpenter', '🪚'],
        ['Newsreader', '📰'], ['Window cleaner'], ['Vet'], ['Surgeon'], ['Ballet dancer', '🩰'], ['Detective', '🕵️'],
        ['Orchestra conductor', '🎼'], ['Flight attendant'], ['Fisherman'], ['Soldier', '🪖'], ['Security guard'],
        ['Rubbish collector'], ['Crane operator', '🏗️'], ['Barber', '💈'], ['Pharmacist', '💊'],
        ['Archaeologist', '🦴'], ['Delivery rider', '🛵'], ['Cleaner', '🧹'],
      ],
      places: [
        ['Hawker centre'], ['MRT train', '🚇'], ['Merlion'], ['Zoo'], ['Library'], ['Hospital', '🏥'],
        ['Swimming pool'], ['Airport'], ['Supermarket', '🛒'], ['Lift'], ['Escalator'], ['Traffic light', '🚦'],
        ['Bus stop', '🚏'], ['Lighthouse'], ['Bridge', '🌉'], ['Windmill'], ['Ferris wheel', '🎡'],
        ['Roller coaster', '🎢'], ['Vacuum cleaner'], ['Hairdryer'], ['Washing machine'], ['Microwave'],
        ['Remote control'], ['Toothpaste'], ['Ceiling fan'], ['Calculator', '🧮'], ['Wheelchair', '🦽'],
        ['Torch', '🔦'], ['Magnifying glass', '🔍'], ['Paper aeroplane'], ['Treasure map', '🗺️'], ['Void deck'],
        ['Mirror', '🪞'],
      ],
      stories: [
        ['The Princess and the Pea', '🫛'], ['Rumpelstiltskin'], ['Beauty and the Beast'], ['Alice in Wonderland', '🐇'],
        ['Robin Hood', '🏹'], ['The Sword in the Stone', '🗡️'], ['The Pied Piper of Hamelin'],
        ['Ali Baba and the Forty Thieves'], ['Sinbad the Sailor', '⛵'], ['The Golden Goose'], ['The Fox and the Grapes', '🍇'],
        ['The Ant and the Grasshopper', '🐜'], ['The Goose That Laid the Golden Eggs'],
        ['The Town Mouse and the Country Mouse'], ['The Crow and the Pitcher'], ['Thumbelina'], ['The Snow Queen', '❄️'],
        ['The Steadfast Tin Soldier'], ['Momotaro the Peach Boy', '🍑'], ['The Monkey King', '🐒'],
        ['Chang\'e and the Moon', '🌕'], ['Sang Nila Utama and the Lion'], ['Badang the Strong Man', '💪'],
        ['Robinson Crusoe', '🏝️'], ['Gulliver\'s Travels'], ['The Nightingale'], ['The Magic Porridge Pot', '🥣'],
        ['The Enormous Turnip'],
      ],
    },

    tricky: {
      animals: [
        ['Praying mantis'], ['Pangolin'], ['Anteater'], ['Platypus'], ['Hermit crab'], ['Electric eel'], ['Mudskipper'],
        ['Hornbill'], ['Porcupine'], ['Vulture'], ['Stingray'], ['Komodo dragon'], ['Firefly'], ['Caterpillar'],
        ['Lobster'], ['Walrus'], ['Armadillo'], ['Meerkat'], ['Dugong'], ['Woodpecker'], ['Kingfisher'],
        ['Monitor lizard'], ['Lemur'], ['Skunk'],
      ],
      actions: [
        ['Parallel parking'], ['Bungee jumping'], ['Synchronised swimming'], ['Fencing'], ['Pole vaulting'],
        ['Rock climbing'], ['Sleepwalking'], ['Having the hiccups'], ['Tightrope walking'], ['Skydiving'],
        ['Doing a magic trick'], ['Changing a baby\'s nappy'], ['Threading a needle'],
        ['Reserving a seat with a tissue packet'], ['Slipping on a banana peel'], ['Playing the violin'],
        ['Trying to swat a mosquito'], ['Spinning a top'], ['Stuck in a revolving door'],
        ['Carrying too many shopping bags'], ['Walking on hot sand'], ['Waiting for the MRT doors to open'],
        ['Opening a jar that will not budge'], ['Brain freeze from ice cream'],
      ],
      food: [
        ['Bak kut teh'], ['Char kway teow'], ['Rojak'], ['Fish head curry'], ['Kueh lapis'], ['Chendol'], ['Fondue'],
        ['Pomegranate'], ['Artichoke'], ['Toffee apple'], ['Peeling a prawn'], ['Teh tarik'], ['Barbecue'],
        ['Soup dumplings'], ['Pineapple tart'], ['Ondeh ondeh'], ['A melting ice lolly'], ['Eating something too spicy'],
        ['Sour plum'], ['Fried carrot cake'], ['Thosai'], ['Otah'], ['Kopi with too much sugar'], ['Popping candy'],
      ],
      jobs: [
        ['Ventriloquist'], ['Astronomer'], ['Lion tamer'], ['Stunt double'], ['Sculptor'], ['Beekeeper'],
        ['Chimney sweep'], ['Lighthouse keeper'], ['Mime artist'], ['Traffic warden'], ['Puppeteer'],
        ['Sign language interpreter'], ['Acrobat'], ['Weather presenter'], ['Food taste tester'], ['Deep sea diver'],
        ['Personal trainer'], ['Translator'], ['Auctioneer'], ['Dog groomer'], ['Lumberjack'],
        ['Air traffic controller'], ['Fortune teller'], ['Tour guide'],
      ],
      places: [
        ['Supertrees at Gardens by the Bay'], ['Hourglass'], ['Telescope'], ['Compass'], ['Parachute'], ['Submarine'],
        ['Hot air balloon'], ['Sundial'], ['Haunted house'], ['Igloo'], ['Pyramid'], ['Time machine'], ['Wind chime'],
        ['Pogo stick'], ['Trampoline'], ['Spider web'], ['Jigsaw puzzle'], ['Rubber band'], ['Mousetrap'],
        ['Treehouse'], ['HDB flat'], ['Mosquito net'], ['Tingkat (tiffin carrier)'], ['Snow globe'], ['Kaleidoscope'],
        ['Mid Autumn lantern'],
      ],
      stories: [
        ['The Little Match Girl'], ['The Wild Swans'], ['The Twelve Dancing Princesses'], ['The Fisherman and His Wife'],
        ['The Musicians of Bremen'], ['The Wolf and the Seven Little Goats'], ['Androcles and the Lion'],
        ['The North Wind and the Sun'], ['The Dog and His Reflection'], ['King Midas and the Golden Touch'],
        ['Icarus and Daedalus'], ['Pandora\'s Box'], ['The Trojan Horse'], ['Theseus and the Minotaur'], ['Stone Soup'],
        ['Bawang Putih Bawang Merah'], ['The Legend of the White Snake'], ['The Ballad of Mulan'], ['Hang Tuah'],
        ['The Monkey and the Crocodile'], ['The Blind Men and the Elephant'], ['The Swordfish Attack on Singapura'],
        ['Rip Van Winkle'], ['The Selfish Giant'],
      ],
    },
  };

  const out = [];
  for (const l of Object.keys(BANK)) {
    for (const c of Object.keys(BANK[l])) {
      for (const [w, e] of BANK[l][c]) out.push({ w, e: e || '', c, l });
    }
  }
  window.CHARADES_WORDS = out;
})();
