/* Draw and Guess: the word bank.
   Kept in its own file so the words never sit in a guesser's page markup.
   Each entry is the word to draw, then any other answers that also count, split by "|".
   Matching ignores case, spaces and punctuation, and accepts simple plurals. */
window.DG_WORDS = {
  // Young: simple objects and animals
  young: [
    'apple', 'banana', 'ball', 'cat', 'dog', 'fish', 'bird', 'sun', 'moon', 'star',
    'tree', 'flower', 'house', 'car', 'bus', 'boat', 'train', 'cake', 'hat', 'shoe',
    'sock', 'cup', 'egg', 'bed', 'book', 'chair', 'clock', 'door', 'key', 'kite',
    'lion', 'tiger', 'elephant', 'monkey', 'frog', 'duck', 'cow', 'pig', 'horse', 'sheep',
    'rabbit|bunny', 'mouse', 'snake', 'turtle|tortoise', 'butterfly', 'spider', 'bee', 'ant', 'snail', 'crab',
    'whale', 'shark', 'octopus', 'penguin', 'owl', 'bear', 'giraffe', 'zebra', 'crocodile', 'chicken|hen',
    'pizza', 'ice cream', 'cookie|biscuit', 'carrot', 'grapes', 'watermelon', 'pear', 'cherry', 'umbrella', 'balloon',
    'rainbow', 'cloud', 'snowman', 'candle', 'bell', 'drum', 'guitar', 'pencil', 'scissors', 'spoon',
    'fork', 'bowl', 'bottle', 'glasses|spectacles', 'crown', 'ring', 'lamp', 'window', 'ladder', 'bicycle|bike',
    'rocket', 'robot', 'teddy bear|teddy', 'heart', 'hand', 'foot', 'nose', 'eye', 'leaf', 'mushroom',
    'sandwich', 'bread', 'cheese', 'toothbrush', 'tent', 'flag', 'present|gift', 'worm', 'ladybird|ladybug', 'fox',
    'dinosaur', 'banana split', 'lollipop', 'cupcake', 'doughnut|donut', 'pineapple', 'strawberry', 'lemon', 'corn', 'boot',
  ],
  // Family: a bit harder, with plenty of Singapore flavour
  family: [
    'durian', 'satay', 'HDB flat|hdb', 'MRT train|mrt', 'Merlion', 'chilli crab', 'kaya toast', 'hawker centre|hawker center', 'rambutan', 'mangosteen',
    'mooncake', 'lantern', 'red packet|ang bao|angpow|hongbao', 'dragon dance', 'lion dance', 'chicken rice', 'ice kacang', 'bubble tea', 'roti prata|prata', 'trishaw',
    'playground', 'lighthouse', 'volcano', 'island', 'castle', 'pirate', 'treasure chest|treasure', 'mermaid', 'dragon', 'unicorn',
    'wizard', 'ghost', 'astronaut', 'alien', 'spaceship', 'planet', 'telescope', 'microscope', 'magnet', 'battery',
    'light bulb|bulb', 'skateboard', 'roller coaster', 'ferris wheel', 'swimming pool|pool', 'waterfall', 'mountain', 'bridge', 'tractor', 'helicopter',
    'aeroplane|airplane|plane', 'submarine', 'ambulance', 'fire engine|fire truck', 'police car', 'traffic light', 'post box|postbox|letterbox', 'hot air balloon', 'parachute', 'camera',
    'television|tv', 'computer|laptop', 'headphones', 'microphone', 'trophy', 'medal', 'football|soccer ball', 'basketball', 'shuttlecock', 'tennis racket|racket',
    'birthday cake', 'popcorn', 'hot dog', 'hamburger|burger', 'noodles', 'chopsticks', 'dumpling', 'sushi', 'fried egg', 'pancake',
    'toaster', 'kettle', 'fridge|refrigerator', 'washing machine', 'vacuum cleaner|vacuum', 'sofa|couch', 'bookshelf', 'piano', 'violin', 'trumpet',
    'paintbrush', 'sunflower', 'cactus', 'palm tree', 'coconut', 'sunglasses', 'flip flops|slippers', 'raincoat', 'scarf', 'gloves',
    'backpack|schoolbag', 'suitcase', 'compass', 'binoculars', 'campfire', 'fishing rod', 'anchor', 'sailboat', 'starfish', 'jellyfish',
    'seahorse', 'dolphin', 'otter', 'kangaroo', 'koala', 'panda', 'peacock', 'flamingo', 'parrot', 'bat',
    'hedgehog', 'squirrel', 'camel', 'gorilla', 'hippo|hippopotamus', 'rhino|rhinoceros', 'orang utan|orangutan', 'mosquito', 'caterpillar', 'gecko|lizard',
  ],
  // Tricky: ideas, actions and places that take some thinking to draw
  tricky: [
    'gravity', 'shadow', 'echo', 'reflection', 'evaporation', 'photosynthesis', 'earthquake', 'tsunami', 'eclipse', 'constellation',
    'black hole', 'time machine', 'homework', 'traffic jam', 'queue', 'sneeze', 'hiccup', 'yawn', 'nightmare', 'daydream',
    'surprise party', 'applause|clapping', 'invisible', 'escalator', 'revolving door', 'vending machine', 'lift|elevator', 'wind chime', 'spinning top', 'jigsaw puzzle|jigsaw',
    'maze', 'origami', 'iceberg', 'avalanche', 'lightning', 'thunderstorm', 'haze', 'monsoon', 'recycling', 'solar panel',
    'wind turbine', 'dam', 'pulley', 'seesaw', 'food chain', 'life cycle', 'skeleton', 'heartbeat', 'fingerprint', 'footprint',
    'dentist', 'barber|hairdresser', 'chef|cook', 'plumber', 'firefighter|fireman', 'lifeguard', 'magician', 'juggler', 'tightrope', 'scarecrow',
    'statue', 'museum', 'library', 'orchestra', 'choir', 'karaoke', 'hide and seek', 'tug of war', 'musical chairs', 'staircase|stairs',
    'chandelier', 'fireworks', 'supertree', 'void deck', 'chope', 'kampong', 'airport', 'kopitiam|coffee shop', 'National Day Parade|ndp', 'wet market',
    'sandcastle', 'blackout', 'snoring', 'whisper', 'selfie', 'high five', 'piggyback', 'tooth fairy', 'treasure map', 'message in a bottle',
    'camouflage', 'migration', 'hibernation', 'pollination', 'condensation', 'magnifying glass', 'metamorphosis', 'jet lag', 'brain freeze', 'rush hour',
  ],
};
