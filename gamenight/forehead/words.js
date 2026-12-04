/* Forehead Frenzy word bank. Original list for a Singapore family, ages 6 to adult.
   Family friendly only: no titles rated for adults, no horror, no politics, no controversial people.
   Titles and names are mentioned as words to guess; no logos or images.
   Line format: "Word|emoji|no-go 1,no-go 2,no-go 3". Young entries always have an emoji (shown big above the word).
   Family and Teens entries always have three no-go words for the Taboo twist.
   Exposed as window.FOREHEAD_WORDS = { categories: [{id, name, emoji}], words: [{ w, e, nogo, c, l }] }. */
(function () {
  'use strict';
  const CATEGORIES = [
    ['movies', 'Movies', '🎬'], ['tv', 'TV shows and streaming', '📺'], ['animated', 'Animated and kids', '🧸'],
    ['games', 'Games and apps', '🎮'], ['music', 'Music and pop stars', '🎤'], ['sports', 'Sports and football', '⚽'],
    ['animals', 'Animals', '🐾'], ['singapore', 'Singapore', '🦁'], ['food', 'Food', '🍜'],
    ['act', 'Act it out', '🎭'], ['jobs', 'Jobs', '👩‍🚒'], ['everyday', 'Things everyone knows', '💡'],
  ];

  const BANK = {
    young: {
      animated: `Peppa Pig|🐷
Bluey|🐶
Paw Patrol|🐕
Elsa|❄️
Mickey Mouse|🐭
Nemo|🐠
Minions|🍌
Pikachu|⚡
Hello Kitty|🎀
Doraemon|🔔
Winnie the Pooh|🍯
Buzz Lightyear|🚀`,
      games: `Hide and seek|🙈
Kite|🪁
Jigsaw puzzle|🧩
Dice|🎲
Balloon|🎈
Yo-yo|🪀
Teddy bear|🧸
Video game|🎮
Building blocks|🧱
Skipping rope|🪢`,
      music: `Drum|🥁
Guitar|🎸
Piano|🎹
Trumpet|🎺
Violin|🎻
Microphone|🎤
Singing|🎶
Headphones|🎧
Birthday song|🎂
Dancing|💃`,
      sports: `Football|⚽
Basketball|🏀
Swimming|🏊
Tennis|🎾
Goal|🥅
Medal|🥇
Bicycle|🚲
Running race|🏃
Badminton|🏸
Trophy|🏆`,
      animals: `Cat|🐱
Dog|🐶
Elephant|🐘
Monkey|🐒
Lion|🦁
Penguin|🐧
Giraffe|🦒
Fish|🐟
Rabbit|🐰
Frog|🐸
Butterfly|🦋
Shark|🦈
Turtle|🐢
Cow|🐮
Duck|🦆
Snake|🐍`,
      singapore: `Merlion|🦁
MRT train|🚇
Chicken rice|🍗
Durian|🌵
Satay|🍢
Ice kachang|🍧
Lion dance|🐲
Red packet|🧧
Mooncake|🥮
Hawker centre|🍜`,
      food: `Pizza|🍕
Ice cream|🍦
Banana|🍌
Apple|🍎
Cake|🎂
Noodles|🍜
Egg|🥚
Carrot|🥕
Watermelon|🍉
Cookie|🍪
Milk|🥛
Strawberry|🍓
Popcorn|🍿
Bread|🍞`,
      act: `Brushing your teeth|🪥
Sleeping|😴
Swimming|🏊
Clapping|👏
Waving goodbye|👋
Kicking a ball|⚽
Eating noodles|🍜
Crying|😢
Laughing|😂
Jumping|🦘
Flying like a bird|🐦
Reading a book|📖`,
      jobs: `Doctor|🩺
Teacher|🧑‍🏫
Firefighter|🚒
Police officer|👮
Pilot|✈️
Chef|🧑‍🍳
Astronaut|🧑‍🚀
Farmer|🚜
Dentist|🦷
Builder|👷
Bus driver|🚌`,
      everyday: `Umbrella|☂️
Rainbow|🌈
Sun|☀️
Moon|🌙
Star|⭐
Toothbrush|🪥
Clock|⏰
Car|🚗
Aeroplane|✈️
House|🏠
Shoes|👟
Rocket|🚀
Snowman|⛄
Dinosaur|🦖`,
    },

    family: {
      movies: `Harry Potter|⚡|wizard,Hogwarts,glasses
Star Wars|🌌|Jedi,space,lightsaber
Jurassic Park|🦖|dinosaur,island,T. rex
Spider-Man|🕷️|web,Peter Parker,superhero
Paddington|🐻|bear,marmalade,London
Mary Poppins|☂️|nanny,umbrella,spoonful
Home Alone|🏠|Kevin,Christmas,burglars
Night at the Museum|🦕|exhibits,alive,guard
Back to the Future|⏱️|time machine,DeLorean,Marty
The Wizard of Oz|🌪️|Dorothy,yellow brick road,Toto
Wonka|🍫|chocolate,factory,Willy
Matilda|📚|books,Trunchbull,powers
A Minecraft Movie|⛏️|blocks,Steve,game
Lilo and Stitch|👽|alien,Hawaii,blue
Wicked|🧹|witch,Elphaba,green
Pirates of the Caribbean|🏴‍☠️|Jack Sparrow,ship,treasure
Jumanji|🎲|board game,jungle,drums
Sonic the Hedgehog|💨|fast,blue,rings
The Sound of Music|🎵|nuns,Maria,Austria
Superman|🦸|cape,fly,Clark Kent`,
      tv: `Bluey|🐶|dog,Bingo,Australia
SpongeBob SquarePants|🧽|sponge,Patrick,Bikini Bottom
Sesame Street|🔤|Elmo,Big Bird,puppets
Mr Bean|🧸|Teddy,silly,Mini
Doctor Who|📞|TARDIS,time,police box
MasterChef|👨‍🍳|cooking,judges,competition
The Great British Bake Off|🧁|baking,tent,cake
Blue Planet|🌊|ocean,Attenborough,documentary
Phineas and Ferb|🦆|summer,Perry,platypus
Gravity Falls|🌲|twins,Dipper,mystery
Ninjago|🥷|ninja,bricks,spinjitzu
Avatar The Last Airbender|🌀|Aang,elements,bending
Netflix|📺|streaming,red,binge
YouTube|▶️|videos,subscribe,channel
Disney Plus|🏰|streaming,Mickey,Marvel
The Muppets|🐸|Kermit,Miss Piggy,puppets
Pokemon|⚡|Pikachu,Ash,catch
Shaun the Sheep|🐑|farm,Bitzer,wool`,
      animated: `Frozen|❄️|Elsa,Anna,snow
Moana|🌊|ocean,Maui,boat
Toy Story|🤠|Woody,Buzz,toys
Finding Nemo|🐠|fish,Dory,clownfish
Inside Out|😃|emotions,Joy,Riley
Encanto|🦋|Madrigal,Bruno,magic
Shrek|🧅|ogre,Donkey,swamp
The Lion King|🦁|Simba,Pride Rock,Mufasa
Zootopia|🦊|Judy Hopps,bunny,Nick
Kung Fu Panda|🐼|Po,Dragon Warrior,noodles
Despicable Me|🍌|Gru,Minions,villain
Coco|💀|guitar,Mexico,Miguel
Up|🎈|balloons,house,Carl
The Incredibles|🦸|superhero family,Dash,Elastigirl
Ratatouille|🐀|rat,chef,Paris
Monsters Inc|👹|Sulley,Mike,scream
My Neighbour Totoro|🌳|forest spirit,catbus,Ghibli
The Super Mario Bros Movie|🍄|plumber,Luigi,Peach
KPop Demon Hunters|🎤|singers,K-pop,girl group
The Wild Robot|🤖|Roz,island,goose
Cars|🏎️|Lightning McQueen,race,Mater
Madagascar|🦓|zoo,lemur,penguins
The Little Mermaid|🧜|Ariel,sea,fins
Aladdin|🧞|genie,lamp,carpet`,
      games: `Minecraft|⛏️|blocks,creeper,mine
Roblox|🟥|game,avatar,obby
Mario Kart|🏎️|racing,banana,shell
Tetris|🧱|blocks,lines,falling
Pac-Man|🟡|ghosts,dots,yellow
Among Us|🚀|impostor,crewmate,vote
Angry Birds|🐦|pigs,slingshot,birds
Animal Crossing|🏝️|island,villagers,Tom Nook
Chess|♟️|checkmate,king,board
Uno|🃏|cards,reverse,colours
Jenga|🪵|tower,blocks,fall
Rubik's Cube|🧊|colours,twist,solve
Snakes and Ladders|🐍|board,dice,climb
Sudoku|🔢|numbers,grid,nine
Pokemon Go|📍|catch,walk,phone
Wordle|🟩|five letters,guess,green
Google Maps|🗺️|directions,route,lost
Duolingo|🦉|language,owl,streak
Just Dance|🕺|dancing,moves,screen
Monopoly|🎩|property,money,jail`,
      music: `Taylor Swift|🎤|Eras,singer,Swifties
Ed Sheeran|🎸|ginger,guitar,Shape of You
Adele|🎶|Hello,British,singer
Bruno Mars|🕺|Uptown Funk,singer,Hawaii
BTS|💜|K-pop,band,Army
Blackpink|🖤|K-pop,girl group,Lisa
Coldplay|🌈|band,Chris Martin,Yellow
The Beatles|🪲|Liverpool,band,John Lennon
ABBA|🪩|Mamma Mia,Sweden,Dancing Queen
Mozart|🎼|composer,Austria,classical
Beethoven|🎹|composer,deaf,symphony
Elvis Presley|🕺|King,rock and roll,Graceland
JJ Lin|🎤|Singapore,Mandopop,singer
Karaoke|🎤|sing,microphone,lyrics
Orchestra|🎻|conductor,violins,instruments
Happy Birthday|🎂|song,candles,sing
Queen|👑|Freddie Mercury,band,Bohemian
Billie Eilish|🎧|singer,green hair,Finneas`,
      sports: `Lionel Messi|🐐|Argentina,Inter Miami,Barcelona
Cristiano Ronaldo|7️⃣|Portugal,Siu,number seven
Kylian Mbappe|⚡|France,Real Madrid,fast
Erling Haaland|🤖|Norway,Manchester City,striker
Mohamed Salah|👑|Egypt,Liverpool,Mo
Manchester United|😈|Red Devils,Old Trafford,club
Liverpool|🔴|Anfield,Reds,Salah
Arsenal|🛡️|Gunners,London,Emirates
Real Madrid|⚪|Spain,Bernabeu,white
Barcelona|🔵|Spain,Camp Nou,Barca
Penalty kick|🥅|spot,goalkeeper,foul
Offside|🚩|linesman,flag,defender
Hat trick|🎩|three,goals,match
Yellow card|🟨|referee,warning,booked
World Cup|🏆|tournament,countries,FIFA
Goalkeeper|🧤|gloves,save,net
Usain Bolt|⚡|fastest,Jamaica,sprinter
Joseph Schooling|🏊|Singapore,swimmer,gold
Olympics|🏅|rings,medals,Games
Badminton|🏸|shuttlecock,racket,net
Table tennis|🏓|ping pong,bat,small ball
Formula One|🏎️|racing,car,Grand Prix`,
      animals: `Kangaroo|🦘|Australia,hop,pouch
Panda|🐼|bamboo,China,black and white
Octopus|🐙|eight,legs,ink
Dolphin|🐬|ocean,smart,clicks
Crocodile|🐊|teeth,river,reptile
Otter|🦦|river,swim,Bishan
Orangutan|🦧|ape,orange,Borneo
Chameleon|🦎|colour,lizard,tongue
Peacock|🦚|feathers,tail,bird
Flamingo|🦩|pink,one leg,bird
Hedgehog|🦔|spikes,prickly,small
Sloth|🦥|slow,tree,lazy
Jellyfish|🪼|sting,sea,wobbly
Koala|🐨|eucalyptus,Australia,tree
Camel|🐪|hump,desert,water
Zebra|🦓|stripes,horse,black and white
Owl|🦉|night,hoot,wise
Polar bear|🐻‍❄️|Arctic,white,ice
Cheetah|🐆|fast,spots,cat
Seahorse|🌊|ocean,horse,curly
Hippopotamus|🦛|river,big,mouth
Capybara|🫎|rodent,chill,South America`,
      singapore: `Marina Bay Sands|🏨|hotel,three towers,pool
Gardens by the Bay|🌳|Supertrees,flowers,dome
Changi Airport|✈️|planes,Jewel,travel
Sentosa|🏝️|island,beach,Universal
Kaya toast|🍞|breakfast,coconut jam,kopi
Chilli crab|🦀|seafood,spicy,mantou
Laksa|🍜|noodles,curry,coconut
Orchard Road|🛍️|shopping,malls,street
National Day Parade|🎆|August,fireworks,parade
Singapore Zoo|🐒|animals,Mandai,orangutan
Teh tarik|🫖|tea,pulled,milk
Roti prata|🫓|flatbread,curry,flip
Nasi lemak|🍚|coconut rice,sambal,ikan bilis
Chinese New Year|🧧|red packet,oranges,lion dance
Hari Raya|🌙|Puasa,ketupat,celebration
Deepavali|🪔|lights,Little India,festival
Chope|🧻|tissue,seat,reserve
Singapore Flyer|🎡|wheel,big,view
HDB flat|🏢|home,block,void deck
Kopitiam|☕|coffee shop,kopi,uncle
EZ-Link card|💳|tap,MRT,bus`,
      food: `Sushi|🍣|Japan,raw fish,rice
Spaghetti|🍝|pasta,Italy,meatballs
Hamburger|🍔|bun,patty,fast food
Pancakes|🥞|syrup,flip,breakfast
Fried rice|🍳|wok,egg,leftover
Dumplings|🥟|steamed,dim sum,wrapper
Bubble tea|🧋|pearls,straw,tapioca
Chocolate|🍫|cocoa,sweet,bar
Doughnut|🍩|ring,sprinkles,hole
Hot dog|🌭|sausage,bun,ketchup
Taco|🌮|Mexico,shell,tortilla
Croissant|🥐|French,pastry,butter
Waffles|🧇|squares,syrup,breakfast
Fish and chips|🐟|British,fried,vinegar
Ramen|🍜|Japanese,noodles,broth
French fries|🍟|potato,fried,ketchup
Macaron|🍬|French,colourful,biscuit
Smoothie|🥤|blend,fruit,drink
Mac and cheese|🧀|pasta,cheesy,macaroni
Birthday cake|🎂|candles,party,sing
Cereal|🥣|breakfast,milk,bowl
Avocado|🥑|green,toast,guacamole`,
      act: `Riding a bicycle|🚲|pedal,wheels,bike
Playing the guitar|🎸|strum,strings,music
Taking a selfie|🤳|phone,photo,camera
Walking a dog|🐕|leash,puppy,walk
Flying a kite|🪁|wind,string,sky
Scoring a goal|⚽|football,net,kick
Ice skating|⛸️|ice,rink,glide
Surfing|🏄|wave,board,sea
Fishing|🎣|rod,hook,catch
Juggling|🤹|balls,throw,catch
Playing the piano|🎹|keys,fingers,music
Building a sandcastle|🏖️|beach,bucket,spade
Blowing out candles|🕯️|birthday,cake,wish
Hula hoop|⭕|waist,spin,hoop
Bowling|🎳|pins,strike,ball
Archery|🏹|bow,arrow,target
Sneezing|🤧|achoo,nose,cold
Yawning|🥱|tired,mouth,sleepy
Lifting weights|🏋️|gym,heavy,muscles
Eating spaghetti|🍝|pasta,fork,twirl
Robot dance|🤖|robot,dance,stiff
Penalty shootout|🥅|football,goalkeeper,kick
Changing a light bulb|💡|lamp,screw,ladder
Walking on the Moon|🌕|astronaut,gravity,space`,
      jobs: `Nurse|🩺|hospital,doctor,patient
Vet|🐾|animals,doctor,pets
Hawker|🍜|food stall,cook,hawker centre
Scientist|🔬|lab,experiment,test tube
Librarian|📚|books,quiet,library
Hairdresser|💇|haircut,scissors,salon
Magician|🎩|tricks,rabbit,wand
Footballer|⚽|football,player,goals
Referee|🟨|whistle,cards,match
Lifeguard|🛟|pool,beach,rescue
Plumber|🔧|pipes,toilet,leak
Zookeeper|🦁|zoo,animals,feed
Baker|🥖|bread,oven,cakes
Gardener|🌷|plants,flowers,garden
Detective|🔍|clues,mystery,solve
Mechanic|🔧|car,repair,garage
Postman|📮|letters,parcels,deliver
Photographer|📷|camera,pictures,photo
Delivery rider|🛵|food,motorbike,deliver
Taxi driver|🚕|car,passengers,fare`,
      everyday: `Smartphone|📱|phone,screen,call
Volcano|🌋|lava,erupt,mountain
Homework|📝|school,teacher,assignment
Alarm clock|⏰|wake up,morning,ring
Traffic light|🚦|red,green,road
Escalator|↗️|stairs,moving,mall
Lift|🛗|up,down,floors
Mirror|🪞|reflection,glass,look
Pillow fight|🛏️|pillow,bed,hit
Shadow|👤|dark,sun,follow
Washing machine|🧺|clothes,laundry,spin
Passport|🛂|travel,airport,country
Suitcase|🧳|travel,pack,bag
Robot|🤖|machine,metal,beep
Pirate|🏴‍☠️|ship,treasure,parrot
Wi-Fi|📶|internet,password,signal
Telescope|🔭|stars,look,lens
Rollercoaster|🎢|ride,theme park,loop
Fireworks|🎆|bang,sky,New Year
Thunderstorm|⛈️|lightning,rain,thunder
Hiccups|😮|hic,breath,water
Remote control|📺|TV,buttons,channel
Headphones|🎧|ears,music,listen
Recycling|♻️|bin,plastic,environment
Tooth fairy|🧚|tooth,pillow,coin`,
    },

    teen: {
      movies: `Avengers Endgame|🧤|Thanos,Marvel,superheroes
Black Panther|🐾|Wakanda,Marvel,king
The Lord of the Rings|💍|ring,Frodo,hobbit
Top Gun Maverick|✈️|pilot,Tom Cruise,jets
Mission Impossible|🕶️|Tom Cruise,spy,stunts
Indiana Jones|🤠|whip,hat,archaeologist
Titanic|🚢|ship,iceberg,Jack
Interstellar|🪐|space,black hole,Nolan
Inception|🌀|dreams,spinning top,Nolan
Avatar|🔵|blue,Pandora,Na'vi
Crazy Rich Asians|💍|Singapore,wedding,rich
Dune|🏜️|desert,sand worm,spice
Barbie|💖|doll,pink,Ken
Hidden Figures|🧮|NASA,maths,women
Transformers|🚗|robots,cars,Optimus
How to Train Your Dragon|🐉|Toothless,Viking,Hiccup
Ghostbusters|👻|ghosts,proton pack,who you gonna call
Star Trek|🖖|Enterprise,Spock,captain`,
      tv: `The Mandalorian|🪖|Star Wars,Grogu,helmet
One Piece|🏴‍☠️|Luffy,pirates,anime
Dragon Ball|🐉|Goku,anime,Super Saiyan
Naruto|🍥|ninja,anime,Hokage
The Simpsons|🍩|Homer,Bart,yellow
Friends|☕|Central Perk,Ross,Rachel
Sherlock|🔍|detective,Watson,Baker Street
Planet Earth|🌍|nature,documentary,Attenborough
Hannah Montana|🎤|Miley,pop star,secret
High School Musical|🏀|Troy,Gabriella,singing
Spotify|🎧|music,playlist,streaming
Podcast|🎙️|audio,episodes,listen
Binge watching|🛋️|episodes,series,all night
Spoiler alert|🤫|ending,reveal,ruin`,
      animated: `Spirited Away|🐉|Chihiro,Ghibli,bathhouse
Spider-Man Into the Spider-Verse|🕸️|Miles Morales,multiverse,web
Inside Out 2|😰|Anxiety,emotions,Riley
Moana 2|🛶|ocean,Maui,sequel
Zootopia 2|🐍|Judy,Nick,sequel
Turning Red|🐼|panda,Mei,Toronto
WALL-E|🤖|robot,EVE,rubbish
Elemental|🔥|fire,water,city`,
      games: `Fortnite|🪂|battle royale,building,Victory Royale
The Legend of Zelda|🗡️|Link,Hyrule,triforce
EA Sports FC|⚽|FIFA,football,Ultimate Team
Clash Royale|👑|cards,towers,Supercell
Brawl Stars|⭐|Supercell,brawlers,mobile
Geometry Dash|🔷|jump,cube,levels
Subway Surfers|🛹|train,run,coins
Stardew Valley|🌾|farm,crops,Pelican Town
Overcooked|🍳|kitchen,chaos,co-op
Rocket League|🚗|cars,football,boost
Candy Crush|🍬|match three,sweets,levels
Nintendo Switch|🕹️|console,Joy-Con,Mario
PlayStation|🎮|Sony,console,controller
WhatsApp|💬|messages,chat,green
Grab|🚗|ride,taxi,app
Screen time|📱|phone,hours,limit`,
      music: `Olivia Rodrigo|💜|drivers licence,singer,Sour
Sabrina Carpenter|🍒|Espresso,singer,short
Harry Styles|🍉|One Direction,singer,Watermelon Sugar
Dua Lipa|💃|Levitating,singer,pop
Ariana Grande|🎀|ponytail,Wicked,singer
Stray Kids|🧭|K-pop,boy band,JYP
Imagine Dragons|🐉|band,Believer,Radioactive
Stefanie Sun|☀️|Singapore,Mandopop,singer
Michael Buble|🎄|Christmas,crooner,Canada
Lady Gaga|⚡|Poker Face,singer,Little Monsters
Bohemian Rhapsody|🎸|Queen,Galileo,song
Music festival|🎪|stage,crowd,tickets`,
      sports: `Jude Bellingham|🎩|England,Real Madrid,midfielder
Lamine Yamal|🌟|Barcelona,Spain,teenager
Harry Kane|🦁|England,Bayern,striker
Bukayo Saka|⭐|Arsenal,England,winger
Virgil van Dijk|🧱|Liverpool,Netherlands,defender
Son Heung-min|🇰🇷|Korea,Spurs,captain
Kevin De Bruyne|🎯|Belgium,Manchester City,assists
Manchester City|🩵|Etihad,Haaland,blue
Chelsea|🦁|Stamford Bridge,London,Blues
Bayern Munich|🏰|Germany,Bundesliga,Kane
Paris Saint-Germain|🗼|PSG,France,Paris
Champions League|⭐|Europe,clubs,trophy
Premier League|🦁|England,clubs,EPL
Bicycle kick|🚲|overhead,acrobatic,volley
Clean sheet|🧤|no goals,goalkeeper,conceded
Nutmeg|🌰|between legs,skill,ball
VAR|📺|video,referee,review
Own goal|😬|wrong net,mistake,score
Free kick|🎯|foul,wall,curl
Golden Boot|👟|top scorer,award,goals
Simone Biles|🤸|gymnast,USA,Olympics
Lewis Hamilton|🏁|Formula One,Ferrari,British
Stephen Curry|🏀|three pointer,Warriors,NBA
Roger Federer|🎾|Swiss,tennis,Wimbledon
Marathon|🏃|42 kilometres,run,race`,
      animals: `Platypus|🦆|duck bill,Australia,mammal
Axolotl|🦎|salamander,pink,regrow
Pangolin|🐾|scales,anteater,roll
Komodo dragon|🐉|lizard,Indonesia,biggest
Narwhal|🦄|tusk,whale,Arctic
Manta ray|🌊|fish,wings,ocean
Dugong|🐄|sea cow,manatee,seagrass
Hornbill|🐦|beak,bird,casque
Meerkat|🐾|stand,desert,lookout
Mosquito|🦟|bite,itchy,dengue`,
      singapore: `Supertree Grove|🌳|Gardens by the Bay,lights,tall
Jewel waterfall|💧|Changi,indoor,rain vortex
Pulau Ubin|🚲|island,kampong,bumboat
Little India|🪔|Serangoon,Indian,Tekka
Chinatown|🏮|Chinese,Smith Street,temple
Kampong Glam|🕌|Arab Street,Sultan Mosque,Malay
Raffles Hotel|🍹|Singapore Sling,colonial,hotel
Esplanade|🎭|durian,theatre,Marina
Singlish|🗣️|lah,English,slang
Milo dinosaur|🦕|chocolate,powder,iced
Char kway teow|🍝|noodles,flat,fried
Bak kut teh|🍲|pork rib,soup,herbal
Peranakan|🏠|Nyonya,Baba,culture
PSLE|📝|exam,Primary Six,results
Botanic Gardens|🌺|orchids,UNESCO,park
Bird Paradise|🦜|Mandai,birds,park`,
      food: `Dubai chocolate|🍫|pistachio,viral,kunafa
Kimchi|🥬|Korea,cabbage,spicy
Dim sum|🥟|steamed,yum cha,basket
Lasagne|🍝|layers,pasta,Italian
Burrito|🌯|wrap,Mexican,beans
Milkshake|🥤|milk,ice cream,straw
Chicken nuggets|🍗|breaded,dip,fast food
Spring roll|🥢|fried,wrapper,crispy
Pineapple tart|🍍|Chinese New Year,pastry,jam
Hot pot|🍲|soup,boil,steamboat`,
      act: `Moonwalking|🕺|dance,backwards,slide
Conducting an orchestra|🎼|baton,music,conductor
Tightrope walking|🎪|rope,balance,circus
Golf swing|⛳|club,hole,tee
Doing a magic trick|🪄|wand,card,abracadabra
Typing on a keyboard|⌨️|computer,keys,type
Ironing clothes|👕|iron,creases,shirt
Rowing a boat|🚣|oars,water,paddle
Baking a cake|🎂|oven,mix,flour
Goal celebration|🙌|football,score,cheer`,
      jobs: `Architect|📐|buildings,design,plans
Lawyer|⚖️|court,law,client
Journalist|📰|news,reporter,story
Engineer|⚙️|build,machines,design
Programmer|💻|code,computer,software
Flight attendant|🛫|plane,cabin,service
Judge|⚖️|court,verdict,hammer
Barista|☕|coffee,latte,cafe
YouTuber|▶️|videos,subscribers,channel
Game designer|🎮|video games,levels,create
Weather forecaster|🌦️|rain,TV,forecast
Archaeologist|🏺|dig,ancient,fossils`,
      everyday: `Black hole|🕳️|space,gravity,light
Solar eclipse|🌑|Moon,Sun,dark
Saturn|🪐|rings,planet,gas giant
Password|🔑|login,secret,letters
Emoji|😂|smiley,text,face
Group chat|💬|messages,friends,phone
Labubu|🧸|toy,blind box,monster
Charger|🔌|phone,battery,cable
Jet lag|✈️|tired,time zone,flight
Earthquake|🌍|shake,ground,Richter
Haircut|💇|barber,scissors,short
Fridge|🧊|cold,food,kitchen
Christmas tree|🎄|decorations,star,presents
Library|📚|books,quiet,borrow`,
    },
  };

  const words = [];
  for (const level of Object.keys(BANK)) {
    for (const c of Object.keys(BANK[level])) {
      for (const line of BANK[level][c].split('\n')) {
        const t = line.trim();
        if (!t) continue;
        const [w, e, nogo] = t.split('|');
        words.push({ w: w.trim(), e: (e || '').trim(), nogo: nogo ? nogo.split(',').map(s => s.trim()) : [], c, l: level });
      }
    }
  }
  window.FOREHEAD_WORDS = { categories: CATEGORIES.map(([id, name, emoji]) => ({ id, name, emoji })), words };
})();
