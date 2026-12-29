export type PRODUCT = {
    name: string
    flavours: string[]
    desc: string
    img: string
    description: string
    id: string
    price: number
    alt?: string
    color: string
    likeThisIds: string[]
}

export const CHERRY_COLA_ICE: PRODUCT = {
    name: 'PRIME Cherry Cola Ice',
    flavours: ['Cherry', 'Cola', 'Ice'],
    desc: 'Bright cherry and classic cola sweetness finished with a crisp icy cool-down.',
    description:
        'A nostalgic cherry-cola profile built on juicy cherry notes, a rich cola base, and a clean cooling finish. The flavor blends caramel sweetness, vanilla, citrus zest, and gentle spice for a smooth, refreshing vape with a polished adult feel.',
    img: '/public/imgs/products/cherry-cola-ice.webp',
    id: 'host-cherry-cola-ice',
    price: 4.99,
    alt: 'Host Hybrid Cherry Cola Ice',
    color: '#ca020e',
    likeThisIds: [
        'host-strawberry-ice',
        'pod-salt-prime-cherry-ice',
        'host-lemon-soda-fizz',
        'host-gummy-bear',
    ],
}

export const STRAWBERRY_ICE: PRODUCT = {
    name: 'PRIME Strawberry Ice',
    flavours: ['Strawberry', 'Ice'],
    desc: 'Juicy ripe strawberries with a bright, refreshing icy finish.',
    description:
        'Fresh-picked strawberry flavor leads the profile with lush berry sweetness, a light tart edge, and a delicate floral tone. A clean cooling finish keeps it crisp, vibrant, and easy to enjoy from the first draw to the last.',
    img: '/public/imgs/products/strawberry-ice.webp',
    id: 'host-strawberry-ice',
    price: 4.99,
    alt: 'Host Hybrid Strawberry Ice',
    color: '#d8438e',
    likeThisIds: [
        'host-cherry-cola-ice',
        'host-triple-berry-ice',
        'host-gummy-bear',
        'host-peach-punch-fizz',
    ],
}

// export const PEACH_PUNCH_FIZZ: PRODUCT = {
//     name: 'PRIME Fizzy Peach Punch',
//     flavours: ['Peach', 'Leamon', 'Soda'],
//     desc: 'Soft peach sweetness with lively citrus punch and sparkling fizz.',
//     description:
//         'This blend opens with sun-ripened peach and soft floral sweetness, then adds a bright mixed-fruit punch layer for extra lift. A fizzy soda-like finish gives it a sparkling, energetic character without overpowering the fruit.',
//     img: '/public/imgs/products/peach-punch-fizz.webp',
//     id: 'host-peach-punch-fizz',
//     price: 4.99,
//     alt: 'Host Hybrid Fizzy Peach Punch',
//     color: '#fca766',
//     likeThisIds: [
//         'host-strawberry-ice',
//         'host-gummy-bear',
//         'host-lemon-soda-fizz',
//         'pod-salt-prime-mango-smoothie',
//     ],
// }

export const TOBACCO_VANILLA_CARAMEL: PRODUCT = {
    name: 'PRIME Tobacco Vanilla Caramel',
    flavours: ['Tobacco', 'Vanilla', 'Caramel'],
    desc: 'Warm tobacco wrapped in smooth vanilla and golden caramel.',
    description:
        'A rich tobacco blend with earthy, toasted depth is softened by creamy vanilla and finished with buttery caramel. The result is full-bodied, balanced, and dessert-like without losing the classic tobacco character.',
    img: '/public/imgs/products/tobacco-vanilla-caramel.webp',
    id: 'host-tobacco-vanilla-caramel',
    price: 4.99,
    alt: 'Host Hybrid Tobacco Vanilla Caramel',
    color: '#ff5e00',
    likeThisIds: [
        'host-new-york-cheesecake',
        'host-red-wine-ice',
        'host-forest-fruit-leather',
        'host-cherry-cola-ice',
    ],
}

export const SOUR_APPLE_ICE: PRODUCT = {
    name: 'PRIME Sour Apple Ice',
    flavours: ['Green Apple', 'Sour', 'Ice'],
    desc: 'Sharp green apple tang with a cool icy finish.',
    description:
        'Crisp sour apple drives this flavor with tart skin, juicy flesh, and a lively acidic bite. A touch of sweetness smooths the edge, while the icy finish keeps every inhale bright and refreshing.',
    img: '/public/imgs/products/sour-apple-ice.webp',
    id: 'host-sour-apple-ice',
    price: 4.99,
    alt: 'Host Hybrid Sour Apple Ice',
    color: '#58ad0e',
    likeThisIds: [
        'host-lemon-lime-ice',
        'pod-salt-prime-kiwi-guava-ice',
        'host-cucumber-lemon-ice',
        'pod-salt-prime-cherry-ice',
    ],
}

export const GUMMY_BEAR: PRODUCT = {
    name: 'PRIME Gummy Bear',
    flavours: ['Mixed Fruit', 'Candy', 'Gummy'],
    desc: 'A playful candy-style mix of juicy fruits and soft sweetness.',
    description:
        'This candy profile combines strawberry, orange, lemon, and cherry into a colorful gummy-bear blend. Sweet and nostalgic, it delivers a smooth fruit-candy character that stays bright without becoming heavy.',
    img: '/public/imgs/products/gummy-bears.webp',
    id: 'host-gummy-bear',
    price: 4.99,
    alt: 'Host Hybrid Gummy Bear',
    color: '#f3bdc4',
    likeThisIds: [
        'host-strawberry-ice',
        'host-triple-berry-ice',
        'host-cherry-cola-ice',
        'host-lemon-soda-fizz',
    ],
}

export const RED_MOJITO: PRODUCT = {
    name: 'PRIME Red Mojito',
    flavours: ['Mint', 'Lime', 'Red Berries', 'Mojito'],
    desc: 'Mint and lime mojito with a juicy red-berry twist.',
    description:
        'Fresh mint and zesty lime build the classic mojito base, then ripe red berries add a juicy layer of sweetness and tartness. The result is cool, vibrant, and cocktail-inspired with a clean finish.',
    img: '/public/imgs/products/red-mojito.webp',
    id: 'host-red-mojito',
    price: 4.99,
    alt: 'Host Hybrid Red Mojito',
    color: '#302a41',
    likeThisIds: [
        'host-lemon-lime-ice',
        'host-cucumber-lemon-ice',
        'pod-salt-prime-kiwi-guava-ice',
        'pod-salt-prime-cherry-ice',
    ],
}

export const NEW_YORK_CHEESECAKE: PRODUCT = {
    name: 'PRIME New York Cheesecake',
    flavours: ['Cheesecake', 'Vanilla', 'Graham Cracker', 'Lemon'],
    desc: 'Creamy cheesecake with vanilla, graham crust, and a hint of citrus.',
    description:
        'A dense cheesecake base delivers rich creaminess, soft vanilla, and a subtle tang. Graham-cracker crust and a light lemon lift add depth and balance, creating a smooth dessert flavor with a refined finish.',
    img: '/public/imgs/products/new-york-cheesecake.webp',
    id: 'host-new-york-cheesecake',
    price: 4.99,
    alt: 'Host Hybrid New York Cheesecake',
    color: '#e8b47d',
    likeThisIds: [
        'host-tobacco-vanilla-caramel',
        'host-forest-fruit-leather',
        'host-red-wine-ice',
        'host-gummy-bear',
    ],
}

export const FOREST_FRUIT_LEATHER: PRODUCT = {
    name: 'PRIME Forest Fruit Leather',
    flavours: ['Blackberry', 'Raspberry', 'Blueberry', 'Blackcurrant'],
    desc: 'Deep mixed forest berries with a dense fruit-leather feel.',
    description:
        'Bold wild berries come together in a concentrated jammy blend of blackberry, raspberry, blueberry, and blackcurrant. A dried-fruit depth gives it a chewy fruit-leather character with a rich, slightly earthy finish.',
    img: '/public/imgs/products/forest-fruit-leather.webp',
    id: 'host-forest-fruit-leather',
    price: 4.99,
    alt: 'Host Hybrid Forest Fruit Leather',
    color: '#a42c7b',
    likeThisIds: [
        'host-triple-berry-ice',
        'host-strawberry-ice',
        'host-new-york-cheesecake',
        'host-red-wine-ice',
    ],
}

export const CACTUS_ICE: PRODUCT = {
    name: 'PRIME Cactus Ice',
    flavours: ['Cactus', 'Prickly Pear', 'Ice'],
    desc: 'Fresh cactus sweetness with a clean, cooling finish.',
    description:
        'Light cactus notes bring a watery green freshness, subtle floral tones, and gentle prickly-pear sweetness. The icy finish keeps it crisp and revitalizing, giving the flavor a clean spa-like feel.',
    img: '/public/imgs/products/cactus-ice.webp',
    id: 'host-cactus-ice',
    price: 4.99,
    alt: 'Host Hybrid Cactus Ice',
    color: '#3b354b',
    likeThisIds: [
        'host-cucumber-lemon-ice',
        'host-lemon-lime-ice',
        'pod-salt-prime-kiwi-guava-ice',
        'host-pineapple-ice',
    ],
}

export const ORANGE_FIZZ: PRODUCT = {
    name: 'PRIME Fizzy Peach Punch',
    flavours: ['Peach', 'Lemon', 'Soda'],
    desc: 'Bright Peach citrus with a sparkling lemon, soda-style finish.',
    description:
        'Juicy peach leads with sweet citrus flesh, zest, and a lively tang that feels like sparkling orange soda. The fizzy finish adds a clean tingling sensation and keeps the profile light and refreshing.',
    img: '/public/imgs/products/orange-fizz.webp',
    id: 'host-lemon-soda-fizz',
    price: 4.99,
    alt: 'Host Hybrid Fizzy Peach Punch',
    color: '#fc490d',
    likeThisIds: [
        'host-cherry-cola-ice',
        // 'host-peach-punch-fizz',
        'host-gummy-bear',
        'host-pineapple-ice',
    ],
}

export const LEMON_LIME_ICE: PRODUCT = {
    name: 'PRIME Lemon Lime Ice',
    flavours: ['Lemon', 'Lime', 'Ice'],
    desc: 'Sharp lemon-lime citrus with a refreshing icy chill.',
    description:
        'Tangy lemon zest and juicy lime create a crisp citrus profile with bright acidity and a clean sweetness. A cool icy finish rounds it out, making the blend sharp, refreshing, and easy to keep coming back to.',
    img: '/public/imgs/products/lemon-lime-ice.webp',
    id: 'host-lemon-lime-ice',
    price: 4.99,
    alt: 'Host Hybrid Lemon Lime Ice',
    color: '#dfc10e',
    likeThisIds: [
        'host-sour-apple-ice',
        'host-cucumber-lemon-ice',
        'host-red-mojito',
        'host-cactus-ice',
    ],
}

export const TRIPLE_BERRY_ICE: PRODUCT = {
    name: 'PRIME Triple Berry Ice',
    flavours: ['Strawberry', 'Raspberry', 'Blueberry', 'Ice'],
    desc: 'A juicy berry trio finished with a fresh icy breeze.',
    description:
        'Ripe strawberry, tart raspberry, and sweet blueberry combine into a layered berry blend with both brightness and depth. The cooling finish keeps the profile crisp, smooth, and highly refreshing.',
    img: '/public/imgs/products/triple-berry-ice.webp',
    id: 'host-triple-berry-ice',
    price: 4.99,
    alt: 'Host Hybrid Triple Berry Ice',
    color: '#2b1479',
    likeThisIds: [
        'host-strawberry-ice',
        'host-forest-fruit-leather',
        'host-gummy-bear',
        'pod-salt-prime-cherry-ice',
    ],
}

export const CUCUMBER_LIME_ICE: PRODUCT = {
    name: 'PRIME Cucumber Lemon Ice',
    flavours: ['Cucumber', 'Lemon', 'Ice'],
    desc: 'Cool cucumber freshness with bright lemon and icy clarity.',
    description:
        'Fresh cucumber brings a clean, watery green note, while lemon adds a sharp citrus lift. The icy finish makes the whole profile feel crisp, airy, and spa-like from start to finish.',
    img: '/public/imgs/products/cucumber-lime-ice.webp',
    id: 'host-cucumber-lemon-ice',
    price: 4.99,
    alt: 'Host Hybrid Cucumber Lemon Ice',
    color: '#249635',
    likeThisIds: [
        'host-lemon-lime-ice',
        'host-red-mojito',
        'host-cactus-ice',
        'pod-salt-prime-kiwi-guava-ice',
    ],
}

export const RED_WINE_ICE: PRODUCT = {
    name: 'PRIME Red Wine Ice',
    flavours: ['Red Wine', 'Black Cherry', 'Plum', 'Ice'],
    desc: 'Dark fruit red wine notes softened by a cool icy finish.',
    description:
        'A sophisticated red-wine profile with black cherry, plum, and soft oak undertones delivers depth and richness. Cooling ice smooths the finish and keeps the flavor elegant, dry, and refreshing.',
    img: '/public/imgs/products/red-wine-ice.webp',
    id: 'host-red-wine-ice',
    price: 4.99,
    alt: 'Host Hybrid Red Wine Ice',
    color: '#ff0000',
    likeThisIds: [
        'host-forest-fruit-leather',
        'host-new-york-cheesecake',
        'host-tobacco-vanilla-caramel',
        'host-cherry-cola-ice',
    ],
}

export const PINEAPPLE_ICE: PRODUCT = {
    name: 'PRIME Pineapple Ice',
    flavours: ['Pineapple', 'Ice'],
    desc: 'Sweet tropical pineapple with a bright cooling finish.',
    description:
        'Sun-ripened pineapple brings juicy tropical sweetness, gentle tartness, and a fresh-cut feel. A clean icy finish adds brightness and makes the flavor feel lively, crisp, and refreshing.',
    img: '/public/imgs/products/pineapple-ice.webp',
    id: 'host-pineapple-ice',
    price: 4.99,
    alt: 'Host Hybrid Pineapple Ice',
    color: '#7f6d21',
    likeThisIds: [
        'pod-salt-prime-mango-smoothie',
        // 'host-peach-punch-fizz',
        'host-lemon-soda-fizz',
        'pod-salt-prime-kiwi-guava-ice',
    ],
}

export const MELON_SPLASH: PRODUCT = {
    name: 'PRIME Pod Salt Prime Melon Splash',
    flavours: ['Melon'],
    desc: 'Sweet mixed melon with a smooth, refreshing finish.',
    description:
        'A vibrant blend of juicy melon flavors delivering natural sweetness and a clean, refreshing vape. Soft fruity notes and a balanced finish make it an easy all-day choice for melon lovers.',
    img: '/public/imgs/products/melon-splash.webp',
    id: 'pod-salt-prime-melon-splash',
    price: 4.99,
    alt: 'Pod Salt Prime Melon Splash',
    color: '#be7a50',
    likeThisIds: [
        'pod-salt-prime-mango-smoothie',
        'host-pineapple-ice',
        // 'host-peach-punch-fizz',
        'host-cactus-ice',
    ],
}

export const MANGO_SMOOTHIE: PRODUCT = {
    name: 'PRIME Pod Salt Prime Mango Smoothie',
    flavours: ['Mango', 'Smoothie'],
    desc: 'Creamy ripe mango blended into a rich tropical smoothie.',
    description:
        'Luscious ripe mango combines with a silky smoothie-style finish for a rich tropical experience. Sweet, juicy, and velvety from the first inhale to the last.',
    img: '/public/imgs/products/mango-smoothie.webp',
    id: 'pod-salt-prime-mango-smoothie',
    price: 4.99,
    alt: 'Pod Salt Prime Mango Smoothie',
    color: '#f09e13',
    likeThisIds: [
        'pod-salt-prime-melon-splash',
        'host-pineapple-ice',
        // 'host-peach-punch-fizz',
        'pod-salt-prime-kiwi-guava-ice',
    ],
}

export const KIWI_GUAVA_ICE: PRODUCT = {
    name: 'PRIME Pod Salt Prime Kiwi Guava Ice',
    flavours: ['Kiwi', 'Guava', 'Ice'],
    desc: 'Exotic kiwi and guava finished with an icy cooling sensation.',
    description:
        'Tangy kiwi and sweet tropical guava create a bright fruit blend, while a crisp icy finish keeps every puff refreshing. A balanced tropical profile with just the right amount of cooling.',
    img: '/public/imgs/products/kiwi-guava-ice.webp',
    id: 'pod-salt-prime-kiwi-guava-ice',
    price: 4.99,
    alt: 'Pod Salt Prime Kiwi Guava Ice',
    color: '#8d9a4a',
    likeThisIds: [
        'host-pineapple-ice',
        'pod-salt-prime-mango-smoothie',
        'host-cactus-ice',
        'host-cucumber-lemon-ice',
    ],
}

export const CHERRY_ICE: PRODUCT = {
    name: 'PRIME Pod Salt Prime Cherry Ice',
    flavours: ['Cherry', 'Ice'],
    desc: 'Bold sweet cherry complemented by a crisp icy finish.',
    description:
        'Rich ripe cherry delivers deep fruit sweetness with a slight tart edge, while an icy finish adds freshness without overpowering the flavor. Smooth, vibrant, and refreshing throughout.',
    img: '/public/imgs/products/cherry-ice.webp',
    id: 'pod-salt-prime-cherry-ice',
    price: 4.99,
    alt: 'Pod Salt Prime Cherry Ice',
    color: '#d41f51',
    likeThisIds: [
        'host-cherry-cola-ice',
        'host-strawberry-ice',
        'host-triple-berry-ice',
        'host-red-mojito',
    ],
}

export const PRODUCTS: PRODUCT[] = [
    CHERRY_COLA_ICE,
    STRAWBERRY_ICE,
    // PEACH_PUNCH_FIZZ,
    TOBACCO_VANILLA_CARAMEL,
    SOUR_APPLE_ICE,
    GUMMY_BEAR,
    RED_MOJITO,
    NEW_YORK_CHEESECAKE,
    FOREST_FRUIT_LEATHER,
    CACTUS_ICE,
    ORANGE_FIZZ,
    LEMON_LIME_ICE,
    TRIPLE_BERRY_ICE,
    CUCUMBER_LIME_ICE,
    RED_WINE_ICE,
    PINEAPPLE_ICE,
    MELON_SPLASH,
    MANGO_SMOOTHIE,
    KIWI_GUAVA_ICE,
    CHERRY_ICE,
]

export const NEW_ARRIVALS: PRODUCT[] = [
    CHERRY_COLA_ICE,
    STRAWBERRY_ICE,
    // PEACH_PUNCH_FIZZ,
    TOBACCO_VANILLA_CARAMEL,
]

export const BEST_SELLERS: PRODUCT[] = [
    GUMMY_BEAR,
    RED_MOJITO,
    NEW_YORK_CHEESECAKE,
    FOREST_FRUIT_LEATHER,
]

export const getProductById = (id: string): PRODUCT | null => {
    return PRODUCTS.find(product => product.id === id) ?? null
}

export const hasProductById = (id: string): boolean => {
    return PRODUCTS.some(product => product.id === id)
}

export const getRelatedProducts = (product: PRODUCT): PRODUCT[] => {
    return product.likeThisIds
        .map(getProductById)
        .filter((p): p is PRODUCT => p !== null)
}
