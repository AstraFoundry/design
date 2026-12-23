// Motion follows the verb the object suggests, even when icons share a
// category. Names are matched in order, with product-specific exceptions first.
// Adding an outline without a motion decision fails the catalog check.
// Preserve named, moving layers from the line package except where the
// Sunbeam drawing needs a different hinge, pen order or motion sequence.

// Explicit cues for drawings where the order of the geometry matters.
// Each cue names the path index (or indices), track and optional delay in beats.
export const scores = {
  "car-door": [[0, "notch"]],
  "car-fan": [[[0, 1, 2, 3], "windmill"]],
  "car-fan-auto": [
    [[0, 1, 2, 3], "windmill"],
    [[4, 5], "signal", 4],
  ],
  "car-suspension": [
    [[3, 4, 5], "compress"],
    [1, "compress"],
  ],
  "car-turbine": [[[4, 5, 6, 7, 8], "turbo"]],
  "car-crash": [
    [[0, 1], "right"],
    [[2, 3, 4, 5], "spark", 3],
  ],
  "car-front": [[[1, 2], "traffic"]],
  "bus-front": [[[1, 2], "traffic"]],
  "police-car": [
    [3, "traffic"],
    [0, "siren", 1],
  ],
  ambulance: [[0, "flash"]],
  "fire-truck": [
    [1, "extend"],
    [0, "flash", 3],
  ],
  "truck-loading": [[1, "pin"]],
  "truck-delivery": [[3, "headwind"]],
  "truck-return": [
    [3, "reverse"],
    [4, "left", 2],
  ],
  "gas-station": [
    [0, "transmit"],
    [4, "extend", 3],
  ],
  "helicopter-landing": [[[1, 2, 3], "signal"]],
  wiper: [[2, "wipe"]],
  "wiper-wash": [
    [2, "wipe"],
    [[3, 4, 5, 6, 7, 8], "flash", 2],
  ],
  "wrecking-ball": [[[0, 7], "wreck"]],
  "construction-crane": [[3, "pendulum"]],
  "automatic-gearbox": [
    [3, "transmit"],
    [4, "write", 2],
    [1, "signal", 4],
    [0, "signal", 6],
  ],
  "manual-gearbox": [
    [0, "traffic"],
    [3, "traffic", 3],
    [1, "traffic", 6],
    [4, "traffic", 9],
  ],
  carabiner: [[1, "lid", 1]],
  "mood-look-up": [[[1, 2], "up"]],
  "mood-look-down": [[[1, 2], "down"]],
  "mood-look-left": [
    [1, "left"],
    [2, "write", 2],
  ],
  "mood-look-right": [
    [1, "right"],
    [2, "write", 2],
  ],
  "mood-heart": [[4, "pulse"]],
  "mood-cog": [[[1, 2, 3, 4, 5, 6, 7], "mood-gear"]],
  "hand-heart": [[1, "pulse"]],
  "hand-click": [[[4, 5, 6, 7], "spark", 2]],
  "first-aid-kit": [
    [2, "write"],
    [3, "write", 3],
  ],
  mouse: [[0, "down"]],
  charger: [
    [0, "flash"],
    [1, "compress"],
  ],
  "git-merge": [
    [4, "signal"],
    [1, "transmit", 1],
    [0, "transmit", 4],
    [3, "pulse", 6],
  ],
  "rain-barrel": [[2, "drop"]],
  "book-upload": [
    [3, "reverse"],
    [2, "write", 3],
  ],
  "book-download": [
    [3, "reverse"],
    [2, "write", 3],
  ],
  apple: [[1, "grow"]],
  milk: [[1, "drop"]],
  "piggy-bank": [
    [0, "contract", 3],
    [1, "ring", 4],
  ],
  "egg-cracked": [[1, "write"]],
  "egg-fried": [[0, "dribble"]],
  "circle-chat": [[1, "talk"]],
  protractor: [
    [0, "trace"],
    [1, "signal", 2],
  ],
  "virus-search": [[[15, 16], "orbit"]],
  "robot-arm": [[0, "pivot"]],
  "robot-vacuum": [
    [0, "orbit"],
    [1, "flash"],
  ],
  "vhs-tape": [
    [1, "traffic"],
    [2, "traffic", 3],
  ],
  cassette: [
    [2, "traffic"],
    [3, "traffic", 3],
  ],
  "cassette-player": [[2, "flash"]],
  "rotary-phone": [
    [0, "ring"],
    [1, "trace"],
  ],
  "dental-chair": [[1, "lever"]],
  "yoga-mat": [
    [0, "unfold"],
    [1, "extend", 3],
  ],
  "arrows-down-up": [
    [2, "reverse"],
    [1, "write", 3],
    [0, "reverse", 2],
    [3, "write", 5],
  ],
  "arrows-left-right": [
    [2, "reverse"],
    [1, "write", 3],
    [0, "reverse", 2],
    [3, "write", 5],
  ],
  "arrow-back-up": [
    [1, "reverse"],
    [0, "write", 4],
  ],
  "arrow-bar-to-down": [
    [1, "reverse"],
    [[2, 3], "write", 3],
  ],
  "arrow-bar-to-left": [
    [0, "reverse"],
    [[1, 2], "write", 3],
  ],
  "arrow-bar-right": [
    [0, "reverse"],
    [[1, 2], "write", 3],
  ],
};

const redraw = new Set([
  ...Object.keys(scores),
  "mail",
  "lock-open",
  "printer",
  "battery",
  "wifi",
  "coffee",
  "phone-log",
  "list-tree",
  "directions",
  "waypoints",
  "inhaler",
]);
export const useLineLayers = (name, bindings) => !bindings.all && !redraw.has(name);
const actions = [
  ["heat", /^(rice-bowl|bread)$/],
  ["deal", /^(cards|play-card|playing-cards)/],
  [
    "seal",
    /^(bandage|prescription|safety-vest|quote-open|test-pipe|sticker|hospital-cross|hospital-bed|screw|sewing-machine|tools)$/,
  ],
  ["apply", /^(glue|plunger|needle|needle-thread|syringe|magnet|tweezers|construction)$/],
  ["drink", /^(gas-can|water-cooler|pump-bottle)$/],
  ["lift", /^(balloon|zeppelin|hot-air-balloon)$/],
  ["shut", /^(egg|carambola|sunglasses|hanger|bread|air-balloon)$/],
  ["twirl", /^(hair-dryer|fire-hydrant|bacteria|dental|tooth|dental-broken)$/],
  ["drop-coin", /^pig-money$/],
  ["paddle", /^(pool|swimmer|waterpolo)$/],
  ["tap", /^(pointer|trackpad|hand-finger|hand-stop)/],
  ["charge-cells", /^battery$/],
  ["broadcast", /^wifi$/],
  ["rise-steam", /^coffee$/],
  ["press-can", /^inhaler$/],
  ["write-log", /^(phone-log|list-tree|directions)$/],
  ["network", /^waypoints$/],
  ["play-wind", /^(trumpet|flute|saxophone|jukebox)$/],
  ["glide", /^(kite|bat)$/],
  ["wave-hand", /^mitten$/],
  ["seeds", /^watermelon$/],
  ["motor", /^(film-reel|turntable)$/],
  ["hand-coin", /^hand-coins$/],
  ["roll", /^bowling$/],
  ["landscape", /^(bus-stop|toll-booth)$/],
  ["vent", /^air-purifier$/],
  ["drop-anchor", /^anchor$/],
  ["sift", /^funnel$/],
  ["drip", /^(droplet|eye-drops)$/],
  ["wind-up", /^(fan|ship-wheel|steering-wheel|hurricane|loader-circle|sync)$/],
  ["propel", /^helicopter$/],
  ["rock-pendulum", /^pendulum$/],
  ["vibrate", /^(phone-end|phone-hang-up|brick-phone|bell-school)$/],
  ["pop", /^(boom|confetti|party-popper)$/],

  ["focus", /^(eyeglass|glasses|binoculars|crosshair|search-code|zoom-in)$/],
  ["rhythm", /^(braille|grip|grip-horizontal|grip-vertical|command|space|gamepad)$/],
  ["beat", /^headset$/],
  ["heartbeat", /^heart(-pulse)?$/],
  ["fire", /^fireplace$/],
  ["open-door", /^locker$/],
  ["strands", /^(dna|molecule|yarn)$/],
  ["turn-key", /^(security-key|car-key)$/],
  ["strike", /^(nail|hammer|anvil)$/],
  ["brush", /^(comb|brush|brush-cleaning|broom|paintbrush|paint-roller)$/],
  ["bounce-ball", /^(volleyball|play-(basketball|football|handball|volleyball))$/],
  ["stack", /^(podium|stone-stack|stack|barrel|picnic-table)$/],
  ["set-type", /^(script|typeface|pen-tool|line|math)$/],
  ["reframe", /^(lane|layout|geometry|box)$/],
  ["cut-tool", /^tools$/],
  ["coin", /^(pill|coin|poker-chip)$/],
  ["player", /^stop$/],
  ["stride", /^person-(running|walking)$/],
  ["pour", /^(bubble-tea|cocktail|watering-can)$/],
  ["pin-drop", /^location-pin$/],

  ["count-beads", /^abacus$/],
  ["charge-cells", /^battery-full$/],
  ["traffic-cycle", /^traffic-lights$/],
  ["fan-blades", /^ceiling-fan$/],
  ["swing-beam", /^seesaw$/],
  ["wind-rotor", /^wind-turbine$/],
  ["sound-call", /^phone-ringing$/],
  ["clock-hands", /^alarm-clock$/],
  ["turn-key", /^key(-round)?$/],
  ["insert-key", /^key-skeleton$/],
  ["glance", /^eye$/],
  ["unlock", /^lock-open$/],
  ["feed-sheet", /^printer$/],
  ["flip-lid", /^mail$/],
  ["alarm", /^school-bell$|^phone$|^watch$|^fitness-band$/],
  ["stamp", /^(rubber-stamp|email-stamp|stapler|stamp)$/],
  ["cycle-drum", /^washing-machine$/],
  ["pin-drop", /^map-pin(-house)?$|^pin$|^pinned$/],
  ["folder-pocket", /^folder-open$/],
  ["bar-rise", /^chart-(column|bar-popular|candle|histogram)$/],
  [
    "print-lines",
    /^(file|receipt|sticky-note|article|news|binder|license|shipping-label)$/,
  ],
  [
    "drop-in",
    /^(shopping-cart|basket|shopping-bag|gift-bag|briefcase|briefcase-business|backpack|handbag|laundry-basket|picnic-basket)$/,
  ],
  [
    "radiate",
    /^(lightbulb|smart-bulb|bulb|beehive|antenna|solar-electricity|sun-electricity)$/,
  ],
  ["badge-glint", /^(shield|award|trophy|medal|gem|hard-hat|landmark|first-aid|helmet)$/],
  ["pour-cup", /^coffee-machine$/],
  [
    "rise-steam",
    /^(mug|bowl-spoon|rice-bowl|noodles|camp-stove|cooker|coffee-pin|grill|teapot|kettle|hot-dog|bread|soup|oven-mitt)/,
  ],
  [
    "wind-up",
    /^(pinwheel|windmill|fidget-spinner|ceiling-fan|propeller|whirl|orbits|roulette|wheel$)/,
  ],
  ["unfurl", /^(flag|pennant|windsock|sailboat|kite)/],
  [
    "flight",
    /^(send(-horizontal)?|plane|plane-departure|rocket|jetpack|comet|meteor|ufo|archery-arrow)$/,
  ],
  [
    "roll",
    /^(car|bus|ambulance|truck|truck-front|tractor|van|motorcycle|scooter|bicycle|trailer|skateboard|suitcase-rolling)$/,
  ],
  [
    "turn-page",
    /^(book|books|address-book|bible|notebook|flashcards|magazine|passport|e-passport)(-|$)/,
  ],
  ["flap-mail", /^(mail|circle-mail)/],
  ["type-dots", /^(message|bubble|circle-chat|chat)/],
  [
    "bounce-ball",
    /^(ball-|basketball|tennis-ball|exercise-ball|american-football|rugby|waterpolo|yo-yo|balloon|party-popper|frisbee|soccer-ball|yarn-ball)/,
  ],
  [
    "key-press",
    /^(piano|typewriter|keyboard|arcade-machine|handheld-console|control-unit|game-cartridge|pager)/,
  ],
  [
    "strum",
    /^(guitar|harp|accordion|drum|xylophone|music|clef|orchestra|saxophone|trumpet|flute|jukebox)/,
  ],
  [
    "beat",
    /^(headphones|speaker|boombox|voice|waveform|audio-waveform|mic-vocal|microphone|circle-mic|hearing-aid|ear$|deaf)/,
  ],
  [
    "shutter",
    /^(camera|action-camera|camcorder|video|circle-video|exposure|lens|macro|polaroid|aperture|capture|focus|screenshot|tilt-shift|vr-headset)/,
  ],
  [
    "spotlight",
    /^(brightness|spotlight|hdr|shadow|vignette|uv-index|flare|lantern|flashlight|appearance|moon-stars)/,
  ],
  [
    "record-spin",
    /^(cassette|cd-player|turntable|vinyl|film-reel|vhs-tape|rotary-phone|manual-gearbox|automatic-gearbox|tire$)/,
  ],
  [
    "player",
    /^(play$|player-|circle-play|movie|shareplay|playlist|repeat|loop|refresh|reload|rotate|switch|login|step-|swipe|transition)/,
  ],
  [
    "trace-route",
    /^(arrow|arrows|axis-|u-turn|s-turn|circle-open-arrow|corner|caret|chevron|circle-(arrow|caret|chevron)|square-(arrow|chevron|rounded-arrow|rounded-chevron)|selector|select$|direction|lane-|road-sign|route-|iteration-|redo|undo|forward|reply|ripple-(up|down)|move-)/,
  ],
  [
    "align",
    /^(align-|indent|float-|spacing-|kerning|sort-|baseline|columns-|text-(height|width|direction|wrap|orientation|resize|decrease|increase|split))/,
  ],
  [
    "set-type",
    /^(abc|alphabet-|asterisk|at$|ballpen|blockquote|braces|code|clear-formatting|copy-minus|duplicate|emphasis|forms|heading|highlight|language|letter-|list-|markdown|notdef|quote|ruby-text|scribble|section-sign|separator|tex$|text-|typography|vocabulary|writing|italic|bold|underline|backspace|pencil|prompt|zsh|binary$|alt$|a-b$|pen$|feather|signature|sdk|http-|seo)/,
  ],
  [
    "caret-blink",
    /^(cursor|text-cursor|terminal|trackpad|pointer|input-search|touchpad)/,
  ],
  [
    "balance",
    /^(math-|brackets|logic-|equal|congruent|decimal|backslash|slash|variable|multiplier|percentage|sum|omega|tallymarks|plus-|matrix|periodic-table|question-mark|exclamation-mark)/,
  ],
  [
    "plot",
    /^(chart-|gaussian-|triangular-distribution|uniform-distribution|presentation-analytics|activity-heartbeat|heartbeat|pulse|heart-rate|timeline|businessplan)/,
  ],
  [
    "network",
    /^(git-|ai(?:-|$)|api|app(?:s|-|$)|assembly|asset|auth-|bot-|brain|canary|column-|connection|database|firewall|mcp|microfrontend|middleware|model-|package|pipeline|play-bug|queue-|relation-|robot-user|row-|schema|server|sitemap|source-code|table|thinking|user-key|versions|zero-config|binary-tree|circuit-|cloud-computing|load-balancer|topology|hierarchy|mesh|components|usb|plug|socket|memory-card|sim-card|sd-card|key-card)/,
  ],
  [
    "scan-lines",
    /^(file-(barcode|scan|shredder)|barcode-|scan-|fingerprint-|viewfinder|drawing-tablet|image-generation|printer-3d|fax|photo-sensor|live-view|vr-|smart-glasses|desktop|tablet|crt-monitor|retro-computer|graphics-card|pda$|smart-home)/,
  ],
  [
    "mark-page",
    /^(bookmark|bookmarks|paperclip|tag|tags|badge|ticket|rosette|laurel|label|sticker)/,
  ],
  [
    "file-content",
    /^(file-|clipboard|report|receipt-|archive-|folder-|notes|note$|chalkboard|page-|script-|document|id-card|license|article|vocabulary)/,
  ],
  [
    "reframe",
    /^(photo|image-|user-screen|picture-in-|panorama|aspect-ratio|keyframe|subtitles|artboard|crop|reference-image|favicon|placeholder|background|grid|sketching|square-(dashed|rounded)|radius-|resize|dimensions|inner-|layout-|layers|stack-|box-|border|cap-|drag-drop|template|cell$|gizmo|gradienter|freeze-|stack$|ruler-measure|window|app-window|vignette|angle|join-|columns?|skew-|transform|vector|line-|fold|perspective|flip-|carousel|ease-|split-|shape|polygon|lasso|square[s]?-|bounce-|edit|mask|opacity|brush$|paint|stroke-|prong|tools-|ux-|blend-|blur|color-|grain|noise-|magnetic|shade)/,
  ],
  [
    "weather",
    /^(cloud|rain-|snow|mist|flood|haze|sun|temperature|storm|umbrella|wind-|whirl|fog|thermometer|meteor|iceberg|ripple)/,
  ],
  [
    "glow",
    /^(star|spark|bolt|zap|sun$|lantern|fire-|flame|plasma-|crystal-|christmas-|bomb|charger|battery-|charging-|power-bank|emergency-|crash-sensor|lighthouse|olympic-torch|candle|matchbox)/,
  ],
  [
    "landscape",
    /^(building|home|barn|bed|car-garage|camp|hotel|igloo|island|mosque|museum|pagoda|pillow|prison|school|stadium|tent|tower|wall|mountain|hospital|grave|greenhouse|fence|birdhouse|office|theater|temple|desk$|container|shipping-container|coffin)/,
  ],
  [
    "navigate",
    /^(air-traffic|current-location|gps|live-|location|map|masks|medical|navigation|north-|parking|sign-|world|zoom|search|compass|binoculars|location-arrow|glasses|viewfinder|orbit-|satellite|space-station)/,
  ],
  [
    "express",
    /^(mood-|empathize|angry|laugh|eye-|smile|skull|digital-pet|mickey|pumpkin|ghost|alien|poo|baby$|snowman|robot-|toy-robot|mask|party-|moustache|dog$|cat$)/,
  ],
  [
    "gesture",
    /^(hand-|hand$|thumb|footsteps|muscle|gender|venus|man$|woman|accessible|disabled|person-|old$|blind|cane|crutch|physiotherapist|massage|nurse|tooth|anvil|boxing-glove)/,
  ],
  [
    "stride",
    /^(run|walk|stretch|trek|gymnastics|exercise|treadmill|acrobatic|karate|ski|skate|hiking|roller-|rollercoaster|snowboard|soccer-field|cliff-|yoga|fall|ice-skating|swing|hockey-|running-shoe|dumbbell|barbell|kettlebell|badminton|sword|bow$|golf|cricket|curling|hula-|pick$|scuba|soccer-|disc-|badminton)/,
  ],
  [
    "board-game",
    /^(chess|go-game|claw-machine|lego|meeple|joker|pacman|play-card|playing-cards|poker-chip|pool|scoreboard|sport-|tic-tac|tournament|treasure|olympics|rings$|robot|puzzle|dice$|pokeball|quiz|stacking-rings)/,
  ],
  [
    "sea",
    /^(ship|jetski|ferry|speedboat|submarine|swim|fish|whale|kayak|surfboard|beach|scuba|ripple|shell|fountain|water-)/,
  ],
  [
    "transport",
    /^(air-|aerial-|backhoe|bike|bulldozer|bus|car|camper|drive|drawbar|engine|firetruck|garbage-truck|garden-cart|gas-|helicopter-|jet|locomotive|monorail|moped|motorbike|plane|rv-|scooter|segway|semi-|sleigh|tank|tir$|toll-|track|trolley|unicycle|utility-|wiper|wrecking|zeppelin|skate|wheelchair|walker|stroller|tractor|sled$|truck|wheelbarrow|baby-carriage|elevator|escalator|stairs|monkeybar|drone|mars-rover|astronaut|parachute|hot-air|barrier-|stair)/,
  ],
  [
    "cut-tool",
    /^(axe|saw|chisel|crowbar|construction|drill|screw|hammer|paint|needle|scalpel|tweezer|rake|shovel|pickaxe|trowel|wrench|razor|hair-|toothbrush|tape-dispenser|glue|chain|magnet|knife|safety-vest|sewing-|bandage|paperclip|stapler|link-|cut$|cutting|carabiner|hook|blade$|medical-|vaccine|prescription|dent|first-aid-|medicine|test-|test-tube|flask|bacteria|virus|iron$|ear|brush|hair|sewing|broom|mop|plunger|vacuum|slice|scissors|lash|hair-dryer)/,
  ],
  [
    "growing",
    /^(acorn|bird|bat$|cannabis|deer|dragon|growth|horse|leaf|twig|pig|sprout|seed|spider|tree|wood|flower|clover|ladybug|bug|mushroom|broccoli|cherry|grape|wheat|strawberry|corn|watering|plant|pepper|pot-|bone|horseshoe)/,
  ],
  [
    "pour",
    /^(baby-bottle|bottle|bowl|bucket|bubble-tea|cream-|cup|milk|bubble-tea|glass|salt|kettle|frying-|pump-|drop|soup|towel|soap|spatula|whisk|blender|rolling-pin|pet-|jar$|thermos|bong$|ladle|bucket|mug$|egg|water|pot$|smoking|tea|flask)/,
  ],
  [
    "food",
    /^(avocado|apple|banana|bagel|baguette|burger|bread|cake|carambola|candy|cheese|chocolate|cookie|cotton-|croissant|drumstick|dumpling|egg|fries|gumball|ice-pop|lemon|lollipop|meat|michelin|melon|muffin|nut$|pancake|pie$|pizza|popcorn|pudding|sandwich|sausage|strawberry|sushi|taco|waffle|watermelon|oven-|ice-cream|paper-bag)/,
  ],
  [
    "payment",
    /^(banknote|cash|coin|currency|credit|moneybag|taiwan-dollar|tax|tip-|transaction|transfer|discount|piggy-bank|rosette-|shopping-|wallet|basket-|euro|price|dollar|pay-|gift-open|businessplan)/,
  ],
  [
    "wear",
    /^(barber-|baseball-cap|clothes-|diaper|dress|flip-flops|high-heel|jacket|makeup-|mitten|necklace|necktie|pants|scarf|shirt|shoe|sock|sunglasses|hanger|ring$|luggage|briefcase-|bag|foot|face-mask|watch|shoe|sleeping-bag|guitar-pick)/,
  ],
  [
    "furnish",
    /^(armchair|bench|chair|chandelier|crib|cat-tree|nightstand|office-chair|rocking-chair|standing-desk|stool|toilet|furniture|litter|air-purifier|desk|sofa|hammock|door|toolbox|storage|bird-cage|matchbox|bucket|faucet|tent|light|litter-box|wind-chime|couch|cooler)/,
  ],
  [
    "construct",
    /^(cancel|circle|capsule|category|clubs|club$|cone|cube|cuboid|cylinder|decagram|diabolo|diamond|frustum|hearts|hemisphere|hexago|icons|icosahedron|irregular|jewish|octagon|octahedron|oval|pentagon|pentagram|prism|pyramid|rectangle|rectangular|rosette|sphere|squircle|square|triangle|triangles|trapezoid|semicircle|parallelogram|spade|cross|section-|trident|fidget|ring|ruler|squares-|heart-|baseball|lifebuoy)/,
  ],
];
export const subject = (name) => actions.find(([, pattern]) => pattern.test(name))?.[0];
