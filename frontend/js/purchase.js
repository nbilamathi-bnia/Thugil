"use strict";

/* ========================================
   1. COLLECTION DATA
======================================== */

const PURCHASE_COLLECTIONS = {

    kanjeevaram: {

        id: "kanjeevaram",

        eyebrow: "The Timeless Collection",

        title: "Kanjipuram Silks",

        subtitle: "A legacy of silk, woven through generations.",


        /* Collection description */

        description: {

            eyebrow: "The Queen of Silks",

            heading: "Royalty, woven",

            headingAccent: "into every thread.",

            intro: "A timeless expression of South Indian grandeur, where pure silk meets the brilliance of zari.",

            paragraphs: [

                "Born in the historic temple town of Kanchipuram, the Kanjipuram saree embodies generations of master craftsmanship. Its rich silk, intricate zari work and distinctive contrasting borders reflect the architectural beauty and cultural heritage of Tamil Nadu.",

                "From magnificent temple motifs to delicate floral patterns, every weave carries an expression of elegance and tradition. Celebrated at weddings, festivals and life's most cherished occasions, these sarees are treasured as heirlooms passed from one generation to the next."

            ],

            quote: "Not merely a saree, but a legacy to be worn."

        },


        /* Book cover */

        cover: {

            title: "Kanjipuram Silks",

            subtitle: "The Timeless Collection",

            tagline: "A legacy in every fold"

        },


        /* Saree models and pricing */

        models: [

            {

                number: "KAN-01",

                name: "Royal Crimson",

                tagline: "An expression of royalty.",

                price: 12499,

                image: "./assets/images/purchase/kanjeevaram/model-01.webp"

            },

            {

                number: "KAN-02",

                name: "Golden Heirloom",

                tagline: "A legacy cast in gold.",

                price: 15999,

                image: "./assets/images/purchase/kanjeevaram/model-02.webp"

            },

            {

                number: "KAN-03",

                name: "Saffron Reverie",

                tagline: "Where colour meets poetry.",

                price: 10999,

                image: "./assets/images/purchase/kanjeevaram/model-03.webp"

            },

            {

                number: "KAN-04",

                name: "Temple Splendour",

                tagline: "Woven in the spirit of tradition.",

                price: 18499,

                image: "./assets/images/purchase/kanjeevaram/model-04.webp"

            },

            {

                number: "KAN-05",

                name: "Imperial Violet",

                tagline: "The quiet grandeur of elegance.",

                price: 14999,

                image: "./assets/images/purchase/kanjeevaram/model-05.webp"

            }

        ]

    },


    banarasi: {

        id: "banarasi",

        eyebrow: "The Timeless Collection",

        title: "Banarasi Silks",

        subtitle: "Where golden threads meet centuries of artistry.",


        /* ========================================
           COLLECTION DESCRIPTION
        ========================================= */

        description: {

            eyebrow: "The Golden Weaves of Varanasi",

            heading: "Poetry in silk,",

            headingAccent: "immortalised in gold.",

            intro: "An exquisite expression of Indian artistry, where intricate brocade and luminous zari come together in timeless harmony.",

            paragraphs: [

                "Rooted in the historic weaving traditions of Varanasi, Banarasi sarees celebrate centuries of craftsmanship through elaborate floral motifs, ornamental borders and magnificent pallus. Their intricate patterns reflect a rich artistic heritage shaped by Persian influences and Indian weaving traditions.",

                "From the splendour of royal brocades to the delicate beauty of floral vines, every Banarasi weave embodies refinement and grace. Cherished across generations and celebrated at weddings, festivals and treasured occasions, these sarees transform moments into memories."

            ],

            quote: "Every golden thread carries the soul of an ancient city."

        },


        /* ========================================
           EDITORIAL BOOK COVER
        ========================================= */

        cover: {

            title: "Banarasi Silks",

            subtitle: "The Timeless Collection",

            tagline: "A symphony of silk and gold"

        },


        /* ========================================
           BANARASI SAREE MODELS
        ========================================= */

        models: [

            /* MODEL 01 */

            {

                number: "BAN-01",

                name: "Regal Mulberry",

                tagline: "Royalty in every golden thread.",

                price: 18999,

                image: "./assets/images/purchase/banarasi/model-01.webp"

            },


            /* MODEL 02 */

            {

                number: "BAN-02",

                name: "Festive Mosaic",

                tagline: "A celebration woven in colour.",

                price: 16499,

                image: "./assets/images/purchase/banarasi/model-02.webp"

            },


            /* MODEL 03 */

            {

                number: "BAN-03",

                name: "Rose Reverie",

                tagline: "Where grace blossoms softly.",

                price: 14999,

                image: "./assets/images/purchase/banarasi/model-03.webp"

            },


            /* MODEL 04 */

            {

                number: "BAN-04",

                name: "Golden Eden",

                tagline: "Nature's poetry, woven in gold.",

                price: 17499,

                image: "./assets/images/purchase/banarasi/model-04.webp"

            },


            /* MODEL 05 */

            {

                number: "BAN-05",

                name: "Amethyst Grace",

                tagline: "Elegance in its quietest form.",

                price: 13999,

                image: "./assets/images/purchase/banarasi/model-05.webp"

            }

        ]

    },

        mysore: {

        id: "mysore",

        eyebrow: "The Timeless Collection",

        title: "Mysore Silks",

        subtitle: "The quiet luxury of Karnataka's royal heritage.",


        /* ========================================
           COLLECTION DESCRIPTION
        ========================================= */

        description: {

            eyebrow: "The Royal Weaves of Karnataka",

            heading: "Elegance in simplicity,",

            headingAccent: "luxury in every fold.",

            intro: "An expression of understated grandeur, where the natural lustre of silk meets the delicate brilliance of golden zari.",

            paragraphs: [

                "Rooted in the royal heritage of Mysuru, Mysore silk sarees embody Karnataka's distinguished weaving traditions. Celebrated for their smooth texture, graceful drape and luminous finish, these sarees reflect a timeless appreciation for refined craftsmanship.",

                "From delicate pastel shades to rich royal hues, every weave celebrates the harmony of colour and tradition. Adorned with elegant zari borders and intricate detailing, Mysore silks bring effortless sophistication to cherished celebrations and everyday elegance."

            ],

            quote: "True elegance lies in the beauty of simplicity."

        },


        /* ========================================
           EDITORIAL BOOK COVER
        ========================================= */

        cover: {

            title: "Mysore Silks",

            subtitle: "The Timeless Collection",

            tagline: "The art of understated luxury"

        },


        /* ========================================
           MYSORE SAREE MODELS
        ========================================= */

        models: [

            /* MODEL 01 */

            {

                number: "MYS-01",

                name: "Imperial Plum",

                tagline: "The quiet beauty of royalty.",

                price: 8499,

                image: "./assets/images/purchase/mysore/model-01.webp"

            },


            /* MODEL 02 */

            {

                number: "MYS-02",

                name: "Mint Serenity",

                tagline: "Grace in its purest form.",

                price: 7499,

                image: "./assets/images/purchase/mysore/model-02.webp"

            },


            /* MODEL 03 */

            {

                number: "MYS-03",

                name: "Coral Blossom",

                tagline: "A delicate expression of charm.",

                price: 7999,

                image: "./assets/images/purchase/mysore/model-03.webp"

            },


            /* MODEL 04 */

            {

                number: "MYS-04",

                name: "Pearl Blush",

                tagline: "Softness woven with elegance.",

                price: 7699,

                image: "./assets/images/purchase/mysore/model-04.webp"

            },


            /* MODEL 05 */

            {

                number: "MYS-05",

                name: "Sapphire Majesty",

                tagline: "A timeless shade of grandeur.",

                price: 8999,

                image: "./assets/images/purchase/mysore/model-05.webp"

            }

        ]

    },

        paithani: {

        id: "paithani",

        eyebrow: "The Timeless Collection",

        title: "Paithani Silks",

        subtitle: "The magnificent artistry of Maharashtra, woven in silk and gold.",


        /* ========================================
           COLLECTION DESCRIPTION
        ========================================= */

        description: {

            eyebrow: "The Royal Treasure of Maharashtra",

            heading: "Nature's poetry,",

            headingAccent: "woven into royalty.",

            intro: "A magnificent celebration of colour, craftsmanship and heritage, where vibrant silk meets the intricate artistry of golden zari.",

            paragraphs: [

                "Originating in the historic town of Paithan and flourishing through the weaving traditions of Yeola, Paithani sarees represent one of Maharashtra's most treasured textile legacies. Their distinctive borders and elaborate pallus celebrate nature through intricate peacock, parrot, lotus and floral motifs.",

                "From luminous golden weaves to magnificent jewel-toned silks, every Paithani reflects an extraordinary harmony of colour and craftsmanship. Cherished at weddings, festivals and life's most meaningful celebrations, these sarees embody an artistic heritage that transcends generations."

            ],

            quote: "A masterpiece of nature, preserved in every golden thread."

        },


        /* ========================================
           EDITORIAL BOOK COVER
        ========================================= */

        cover: {

            title: "Paithani Silks",

            subtitle: "The Timeless Collection",

            tagline: "Where nature becomes art"

        },


        /* ========================================
           PAITHANI SAREE MODELS
        ========================================= */

        models: [

            /* MODEL 01 */

            {

                number: "PAI-01",

                name: "Garden of Gold",

                tagline: "Nature's artistry in every thread.",

                price: 24999,

                image: "./assets/images/purchase/paithani/model-01.webp"

            },


            /* MODEL 02 */

            {

                number: "PAI-02",

                name: "Royal Mayura",

                tagline: "A dance of colour and tradition.",

                price: 22499,

                image: "./assets/images/purchase/paithani/model-02.webp"

            },


            /* MODEL 03 */

            {

                number: "PAI-03",

                name: "Midnight Botanica",

                tagline: "Where midnight meets golden splendour.",

                price: 23999,

                image: "./assets/images/purchase/paithani/model-03.webp"

            },


            /* MODEL 04 */

            {

                number: "PAI-04",

                name: "Lotus Serenade",

                tagline: "The gentle poetry of nature.",

                price: 19999,

                image: "./assets/images/purchase/paithani/model-04.webp"

            },


            /* MODEL 05 */

            {

                number: "PAI-05",

                name: "Golden Marigold",

                tagline: "Radiance woven into tradition.",

                price: 21499,

                image: "./assets/images/purchase/paithani/model-05.webp"

            }

        ]

    },
        chanderi: {

        id: "chanderi",

        eyebrow: "The Timeless Collection",

        title: "Chanderi Collection",

        subtitle: "The delicate splendour of Madhya Pradesh's weaving heritage.",


        /* ========================================
           COLLECTION DESCRIPTION
        ========================================= */

        description: {

            eyebrow: "The Timeless Weaves of Madhya Pradesh",

            heading: "Light as a whisper,",

            headingAccent: "rich in tradition.",

            intro: "An exquisite harmony of delicate textures, luminous zari and understated elegance, celebrating the timeless beauty of Indian craftsmanship.",

            paragraphs: [

                "Originating in the historic town of Chanderi in Madhya Pradesh, Chanderi textiles are celebrated for their lightweight texture, delicate transparency and graceful appearance. Traditional floral motifs, geometric patterns and intricate zari borders reflect centuries of distinguished weaving craftsmanship.",

                "From soft ivory and earthy tones to vibrant shades of rose, every Chanderi weave expresses a refined balance of simplicity and splendour. Its airy elegance makes it a timeless choice for intimate celebrations, festive gatherings and moments of effortless sophistication."

            ],

            quote: "The lightest of weaves can carry the richest of traditions."

        },


        /* ========================================
           EDITORIAL BOOK COVER
        ========================================= */

        cover: {

            title: "Chanderi Collection",

            subtitle: "The Timeless Collection",

            tagline: "A whisper of timeless elegance"

        },


        /* ========================================
           CHANDERI SAREE MODELS
        ========================================= */

        models: [

            /* MODEL 01 */

            {

                number: "CHA-01",

                name: "Terracotta Bloom",

                tagline: "Tradition blossoms in every thread.",

                price: 6499,

                image: "./assets/images/purchase/chanderi/model-01.webp"

            },


            /* MODEL 02 */

            {

                number: "CHA-02",

                name: "Ivory Whisper",

                tagline: "The quiet elegance of simplicity.",

                price: 4999,

                image: "./assets/images/purchase/chanderi/model-02.webp"

            },


            /* MODEL 03 */

            {

                number: "CHA-03",

                name: "Olive Opulence",

                tagline: "Nature's grace, touched with gold.",

                price: 7299,

                image: "./assets/images/purchase/chanderi/model-03.webp"

            },


            /* MODEL 04 */

            {

                number: "CHA-04",

                name: "Rose Radiance",

                tagline: "A celebration of timeless femininity.",

                price: 5999,

                image: "./assets/images/purchase/chanderi/model-04.webp"

            },


            /* MODEL 05 */

            {

                number: "CHA-05",

                name: "Dusky Elegance",

                tagline: "Understated beauty with a golden soul.",

                price: 6799,

                image: "./assets/images/purchase/chanderi/model-05.webp"

            }

        ]

    },

    pochampally: {
    id: "pochampally",

    eyebrow: "The Timeless Collection",

    title: "Pochampally Ikat",

    subtitle: "Where colour, geometry and tradition intertwine.",

    description: {
        eyebrow: "The Art of Ikat",

        heading: "Patterns of heritage,",

        headingAccent: "woven with precision.",

        intro: "A remarkable expression of Indian craftsmanship, where vibrant colours and intricate geometric patterns come together in perfect harmony.",

        paragraphs: [
            "Originating from the weaving communities of Telangana, Pochampally sarees celebrate the extraordinary art of Ikat. Through the meticulous process of resist-dyeing yarn before weaving, artisans transform individual threads into beautifully coordinated patterns.",

            "From striking geometric compositions to delicate floral and traditional motifs, every design reflects patience, precision and artistic imagination. Rich in character and cultural identity, Pochampally weaves bring together traditional craftsmanship and contemporary elegance."
        ],

        quote: "Every pattern holds a story. Every thread preserves a tradition."
    },

    cover: {
        title: "Pochampally Ikat",

        subtitle: "The Timeless Collection",

        tagline: "A tapestry of colour and tradition"
    },

    models: [
        {
            number: "POC-01",

            name: "Ivory Tapestry",

            tagline: "A thousand stories woven into one.",

            price: 12499,

            image: "./assets/images/purchase/pochampally/model-01.webp"
        },

        {
            number: "POC-02",

            name: "Saffron Symphony",

            tagline: "A vibrant celebration of heritage.",

            price: 13999,

            image: "./assets/images/purchase/pochampally/model-02.webp"
        },

        {
            number: "POC-03",

            name: "Emerald Mosaic",

            tagline: "Where geometry meets timeless artistry.",

            price: 14999,

            image: "./assets/images/purchase/pochampally/model-03.webp"
        },

        {
            number: "POC-04",

            name: "Azure Reverie",

            tagline: "A poetic harmony of colour and craft.",

            price: 11999,

            image: "./assets/images/purchase/pochampally/model-04.webp"
        },

        {
            number: "POC-05",

            name: "Silver Botanica",

            tagline: "Nature reimagined through every weave.",

            price: 12999,

            image: "./assets/images/purchase/pochampally/model-05.webp"
        }
    ]
},

bandhani: {
    id: "bandhani",

    eyebrow: "The Timeless Collection",

    title: "Bandhani Sarees",

    subtitle: "A thousand little knots, a timeless expression of colour.",

    description: {
        eyebrow: "The Art of a Thousand Knots",

        heading: "Tradition, tied",

        headingAccent: "in every little detail.",

        intro: "A vibrant celebration of colour, patience and artistry, where every delicate dot tells a story of tradition.",

        paragraphs: [
            "Rooted in the rich textile traditions of Gujarat and Rajasthan, Bandhani celebrates the intricate art of resist dyeing. Tiny portions of fabric are carefully tied before dyeing, creating beautiful arrangements of dots, delicate patterns and expressive motifs.",

            "From vibrant festive colours to softly contrasting shades, Bandhani sarees capture the joyful spirit of Indian craftsmanship. Cherished across weddings, festivals and special occasions, every drape reflects the beauty of a tradition preserved through generations."
        ],

        quote: "A thousand knots, bound together by a single tradition."
    },

    cover: {
        title: "Bandhani Sarees",

        subtitle: "The Timeless Collection",

        tagline: "A thousand knots of timeless beauty"
    },

    models: [
        {
            number: "BND-01",

            name: "Crimson Bloom",

            tagline: "A celebration of timeless passion.",

            price: 6499,

            image: "./assets/images/purchase/bandhani/model-01.webp"
        },

        {
            number: "BND-02",

            name: "Ocean Rhythm",

            tagline: "Where colour flows like poetry.",

            price: 5999,

            image: "./assets/images/purchase/bandhani/model-02.webp"
        },

        {
            number: "BND-03",

            name: "Emerald Blush",

            tagline: "A delicate harmony of nature and grace.",

            price: 8499,

            image: "./assets/images/purchase/bandhani/model-03.webp"
        },

        {
            number: "BND-04",

            name: "Violet Whisper",

            tagline: "Elegance in its softest expression.",

            price: 7999,

            image: "./assets/images/purchase/bandhani/model-04.webp"
        },

        {
            number: "BND-05",

            name: "Festive Rhapsody",

            tagline: "Every colour, a reason to celebrate.",

            price: 8999,

            image: "./assets/images/purchase/bandhani/model-05.webp"
        }
    ]
},

tant: {
    id: "tant",

    eyebrow: "The Timeless Collection",

    title: "Tant Sarees",

    subtitle: "The quiet elegance of Bengal, woven into every thread.",

    description: {
        eyebrow: "The Timeless Weaves of Bengal",

        heading: "Simplicity, woven",

        headingAccent: "into timeless grace.",

        intro: "An effortless expression of elegance, where delicate textures and traditional artistry celebrate the beauty of simplicity.",

        paragraphs: [
            "Rooted in the rich weaving traditions of Bengal, Tant sarees are celebrated for their lightweight cotton fabric, distinctive borders and breathable texture. Their delicate motifs and intricate patterns reflect the artistry of generations of traditional weavers.",

            "From classic contrasting borders to graceful floral patterns, Tant sarees bring together everyday comfort and understated sophistication. Perfect for warm summer days, cultural gatherings and cherished celebrations, these timeless weaves embody the beauty of effortless elegance."
        ],

        quote: "True elegance lies in the beauty of simplicity."
    },

    cover: {
        title: "Tant Sarees",

        subtitle: "The Timeless Collection",

        tagline: "The quiet poetry of Bengal"
    },

    models: [
        {
            number: "TAN-01",

            name: "Rustic Heritage",

            tagline: "Rooted in tradition, refined by time.",

            price: 2499,

            image: "./assets/images/purchase/tant/model-01.webp"
        },

        {
            number: "TAN-02",

            name: "Scarlet Serenity",

            tagline: "A graceful balance of colour and calm.",

            price: 2799,

            image: "./assets/images/purchase/tant/model-02.webp"
        },

        {
            number: "TAN-03",

            name: "Crimson Tradition",

            tagline: "The vibrant spirit of timeless heritage.",

            price: 3299,

            image: "./assets/images/purchase/tant/model-03.webp"
        },

        {
            number: "TAN-04",

            name: "Ivory Reverie",

            tagline: "A delicate dream woven in ivory.",

            price: 3499,

            image: "./assets/images/purchase/tant/model-04.webp"
        },

        {
            number: "TAN-05",

            name: "Lotus Grace",

            tagline: "Where nature blossoms into elegance.",

            price: 2999,

            image: "./assets/images/purchase/tant/model-05.webp"
        }
    ]
},

kasavu: {
    id: "kasavu",

    eyebrow: "The Timeless Collection",

    title: "Kasavu Sarees",

    subtitle: "The quiet elegance of Kerala, woven in ivory and gold.",

    description: {
        eyebrow: "The Golden Heritage of Kerala",

        heading: "Simplicity,",

        headingAccent: "adorned in gold.",

        intro: "An understated expression of timeless beauty, where delicate ivory meets the warmth of golden borders.",

        paragraphs: [
            "Rooted in the cultural heritage of Kerala, Kasavu sarees embody the beauty of simplicity and traditional craftsmanship. Their signature ivory tones and luminous golden borders reflect an elegance that transcends generations.",

            "From the joyous celebrations of Onam and Vishu to weddings and cherished family occasions, these sarees remain a symbol of grace and cultural identity. Contemporary variations introduce subtle colours and intricate patterns while preserving the spirit of Kerala's timeless aesthetic."
        ],

        quote: "True elegance needs nothing more than simplicity."
    },

    cover: {
        title: "Kasavu Sarees",

        subtitle: "The Timeless Collection",

        tagline: "Where simplicity becomes splendour"
    },

    models: [
        {
            number: "KAS-01",
            name: "Golden Heritage",
            tagline: "Tradition touched by gold.",
            price: 2999,
            image: "./assets/images/purchase/kasavu/model-01.webp"
        },

        {
            number: "KAS-02",
            name: "Imperial Ivory",
            tagline: "Understated beauty, everlasting grace.",
            price: 3499,
            image: "./assets/images/purchase/kasavu/model-02.webp"
        },

        {
            number: "KAS-03",
            name: "Maroon Grace",
            tagline: "A delicate harmony of tradition and colour.",
            price: 3299,
            image: "./assets/images/purchase/kasavu/model-03.webp"
        },

        {
            number: "KAS-04",
            name: "Festive Radiance",
            tagline: "A celebration of golden traditions.",
            price: 3799,
            image: "./assets/images/purchase/kasavu/model-04.webp"
        },

        {
            number: "KAS-05",
            name: "Malabar Serenity",
            tagline: "Inspired by the quiet beauty of nature.",
            price: 2799,
            image: "./assets/images/purchase/kasavu/model-05.webp"
        }
    ]
},

    /* =========================================
       10. KOTA DORIA COLLECTION
    ========================================= */

    "kota-doria": {

        id: "kota-doria",

        eyebrow: "The Timeless Collection",

        title: "Kota Doria Sarees",

        subtitle: "An ethereal expression of Rajasthan's weaving heritage.",

        description: {

            eyebrow: "The Art of Delicate Weaving",

            heading: "Light as air,",

            headingAccent: "rich in tradition.",

            intro: "An exquisite harmony of delicate textures, graceful transparency and timeless craftsmanship.",

            paragraphs: [

                "Rooted in the weaving traditions of Kota, Rajasthan, Kota Doria sarees are distinguished by their delicate square-check patterns, known as khats. Their airy texture reflects the remarkable precision and artistry of traditional Indian weaving.",

                "From understated floral details to magnificent ornamental borders, these sarees bring together effortless elegance and intricate craftsmanship. Their graceful drape makes them a beautiful expression of refinement, equally suited to intimate celebrations and memorable occasions."

            ],

            quote: "The lightest of weaves, carrying the richness of tradition."

        },

        cover: {

            title: "Kota Doria Sarees",

            subtitle: "The Timeless Collection",

            tagline: "An elegance as light as air"

        },

        models: [

            {
                number: "KOT-01",

                name: "Champagne Garden",

                tagline: "Where nature meets delicate elegance.",

                price: 8499,

                image: "./assets/images/purchase/kota-doria/model-01.webp"
            },

            {
                number: "KOT-02",

                name: "Pearl Whisper",

                tagline: "A quiet expression of timeless grace.",

                price: 6999,

                image: "./assets/images/purchase/kota-doria/model-02.webp"
            },

            {
                number: "KOT-03",

                name: "Golden Aviary",

                tagline: "A golden canvas of nature's poetry.",

                price: 10499,

                image: "./assets/images/purchase/kota-doria/model-03.webp"
            },

            {
                number: "KOT-04",

                name: "Scarlet Majesty",

                tagline: "An expression of radiant grandeur.",

                price: 9499,

                image: "./assets/images/purchase/kota-doria/model-04.webp"
            },

            {
                number: "KOT-05",

                name: "Sunshine Lotus",

                tagline: "Where sunshine blossoms into elegance.",

                price: 8999,

                image: "./assets/images/purchase/kota-doria/model-05.webp"
            }

        ]

    }

};
/* ========================================
   2. COLLECTION IDENTIFICATION
======================================== */

const purchaseParams = new URLSearchParams(
    window.location.search
);

const selectedCollectionId =
    purchaseParams.get("collection") || "kanjeevaram";

const selectedCollection = Object.hasOwn(
    PURCHASE_COLLECTIONS,
    selectedCollectionId
)
    ? PURCHASE_COLLECTIONS[selectedCollectionId]
    : null;


if (selectedCollection) {

    console.log(
        "THUGIL — Selected collection:",
        selectedCollection.title
    );

    console.log(
        "THUGIL — Available models:",
        selectedCollection.models.length
    );

} else {

    console.warn(
        "THUGIL — Collection not available:",
        selectedCollectionId
    );

}


/* ========================================
   3. DYNAMIC COLLECTION HEADING
======================================== */

function renderCollectionHeading() {

    const eyebrow = document.getElementById(
        "purchase-eyebrow"
    );

    const title = document.getElementById(
        "purchase-title"
    );

    const subtitle = document.getElementById(
        "purchase-subtitle"
    );


    /* Handle unavailable collection */

    if (!selectedCollection) {

        eyebrow.textContent = "The Timeless Collection";

        title.textContent = "Collection Unavailable";

        subtitle.textContent =
            "This collection is not available at the moment.";

        document.title = "Collection Unavailable | THUGIL";

        return;

    }


    /* Update heading */

    eyebrow.textContent = selectedCollection.eyebrow;

    title.textContent = selectedCollection.title;

    subtitle.textContent = selectedCollection.subtitle;


    /* Update browser tab title */

    document.title = `${selectedCollection.title} | THUGIL`;

}

renderCollectionHeading();


/* ========================================
   4. DYNAMIC BOOK COVER
======================================== */

function renderBookCover() {

    const bookCoverTitle = document.getElementById(
        "book-cover-title"
    );

    const bookCoverSubtitle = document.getElementById(
        "book-cover-subtitle"
    );

    const bookCoverTagline = document.getElementById(
        "book-cover-tagline"
    );


    if (!selectedCollection) {

        document.getElementById(
            "purchase-showcase"
        ).hidden = true;

        return;

    }


    bookCoverTitle.textContent =
        selectedCollection.cover.title;

    bookCoverSubtitle.textContent =
        selectedCollection.cover.subtitle;

    bookCoverTagline.textContent =
        selectedCollection.cover.tagline;

}

renderBookCover();


/* ========================================
   5. GENERATE EDITORIAL BOOK SPREADS
======================================== */

function generateBookPages() {

    if (!selectedCollection) {

        return;

    }


    const bookPages = document.getElementById(
        "purchase-book-pages"
    );

    bookPages.replaceChildren();


    selectedCollection.models.forEach((model, index) => {

        const pageNumber = String(
            index + 1
        ).padStart(2, "0");


        /* Create book spread */

        const spread = document.createElement("div");

        spread.className = "purchase-book-spread";

        spread.dataset.index = index;

        spread.dataset.model = model.number;


        /* Create left editorial page */

        const leftPage = document.createElement("div");

        leftPage.className =
            "purchase-book-page book-page-left";

        leftPage.innerHTML = `

            <span class="book-model-label">
                Model ${pageNumber}
            </span>

            <span class="book-page-ornament"
                  aria-hidden="true">
                &#9671;
            </span>

            <h3 class="book-model-name">
                ${model.name}
            </h3>

            <p class="book-model-number">
                ${model.number}
            </p>

            <span class="book-page-divider"
                  aria-hidden="true">
            </span>

            <p class="book-model-tagline">
                ${model.tagline}
            </p>

            <span class="book-page-number">
                ${pageNumber}
            </span>

        `;


        /* Create right photograph page */

        const rightPage = document.createElement("div");

        rightPage.className =
            "purchase-book-page book-page-right";


        const image = document.createElement("img");

        image.className = "book-saree-image";

        image.src = model.image;

        image.alt =
            `${selectedCollection.title} - ${model.name}`;

        image.draggable = false;

        image.decoding = "async";


        rightPage.appendChild(image);


        /* Assemble spread */

        spread.appendChild(leftPage);

        spread.appendChild(rightPage);

        spread.hidden = true;

        bookPages.appendChild(spread);

    });


    console.log(
        "THUGIL — Book spreads generated:",
        bookPages.children.length
    );

}

generateBookPages();


/* ========================================
   6. BOOK STATE AND CONFIGURATION
======================================== */

let isBookOpen = false;

let isBookAnimating = false;

let activeBookPage = 0;


const BOOK_ANIMATION_DURATION = 800;


const purchaseBook = document.getElementById(
    "purchase-book"
);

const purchaseBookCover = document.getElementById(
    "purchase-book-cover"
);

const purchaseBookClose = document.getElementById(
    "purchase-book-close"
);

const purchaseBookSpreads = document.querySelectorAll(
    ".purchase-book-spread"
);


/* Reduced motion support */

function getBookAnimationDuration() {

    return window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches
        ? 0
        : BOOK_ANIMATION_DURATION;

}


/* ========================================
   7. OPEN COLLECTION BOOK
======================================== */

function openPurchaseBook() {

    if (
        !selectedCollection ||
        isBookOpen ||
        isBookAnimating ||
        !purchaseBookSpreads.length
    ) {

        return;

    }


    isBookAnimating = true;

    purchaseBookCover.disabled = true;

    activeBookPage = 0;


    /* Display first spread */

    purchaseBookSpreads.forEach((spread, index) => {

        spread.hidden = index !== activeBookPage;

    });


    /* Start hardcover opening animation */

    purchaseBook.classList.add("is-open");


    setTimeout(() => {

        purchaseBook.classList.add("is-settled");

        purchaseBookClose.hidden = false;

        isBookOpen = true;

        isBookAnimating = false;


        /* Display book navigation */

        bookNavigation.hidden = false;

        updateBookNavigation();


        purchaseBookClose.focus({

            preventScroll: true

        });


        console.log("THUGIL — Book opened");

    }, getBookAnimationDuration());

}


/* ========================================
   8. CLOSE COLLECTION BOOK
======================================== */

function closePurchaseBook() {

    if (!isBookOpen || isBookAnimating) {

        return;

    }


    isBookAnimating = true;

    purchaseBookClose.disabled = true;


    /* Hide book navigation */

    bookNavigation.hidden = true;


    /* Start hardcover closing animation */

    purchaseBook.classList.remove("is-settled");

    purchaseBook.classList.remove("is-open");


    setTimeout(() => {

        purchaseBookSpreads.forEach(spread => {

            spread.hidden = true;

        });


        purchaseBookClose.hidden = true;

        purchaseBookClose.disabled = false;

        purchaseBookCover.disabled = false;


        activeBookPage = 0;

        isBookOpen = false;

        isBookAnimating = false;


        purchaseBookCover.focus({

            preventScroll: true

        });


        console.log("THUGIL — Book closed");

    }, getBookAnimationDuration());

}


/* ========================================
   9. BOOK OPEN AND CLOSE EVENTS
======================================== */

if (selectedCollection) {

    purchaseBookCover.addEventListener(

        "click",

        openPurchaseBook

    );


    purchaseBookClose.addEventListener(

        "click",

        closePurchaseBook

    );

}


/* ========================================
   10. PAGE TURN CONFIGURATION
======================================== */

const purchasePageTurn = document.getElementById(
    "purchase-page-turn"
);

const purchaseTurnFront = document.getElementById(
    "purchase-turn-front"
);

const purchaseTurnBack = document.getElementById(
    "purchase-turn-back"
);


const PAGE_TURN_DURATION = 800;


/* ========================================
   11. REALISTIC BOOK PAGE TURNING
======================================== */

function turnBookPage(direction) {

    if (!isBookOpen || isBookAnimating) {

        return;

    }


    if (direction !== 1 && direction !== -1) {

        return;

    }


    const nextPage = activeBookPage + direction;


    if (
        nextPage < 0 ||
        nextPage >= purchaseBookSpreads.length
    ) {

        return;

    }


    isBookAnimating = true;

    purchaseBookClose.disabled = true;

    updateBookNavigation();


    /* Retrieve current and next spreads */

    const currentSpread =
        purchaseBookSpreads[activeBookPage];

    const nextSpread =
        purchaseBookSpreads[nextPage];


    const currentLeft = currentSpread.querySelector(
        ".book-page-left"
    );

    const currentRight = currentSpread.querySelector(
        ".book-page-right"
    );

    const nextLeft = nextSpread.querySelector(
        ".book-page-left"
    );

    const nextRight = nextSpread.querySelector(
        ".book-page-right"
    );


    /* Prepare turning sheet */

    purchasePageTurn.classList.add("no-transition");

    purchasePageTurn.classList.remove(
        "is-left",
        "is-right"
    );


    /* Forward page turn */

    if (direction === 1) {

        purchaseTurnFront.replaceChildren(

            currentRight.cloneNode(true)

        );

        purchaseTurnBack.replaceChildren(

            nextLeft.cloneNode(true)

        );


        purchasePageTurn.classList.add("is-right");

        nextSpread.hidden = false;

        nextLeft.style.visibility = "hidden";

    }


    /* Backward page turn */

    else {

        purchaseTurnFront.replaceChildren(

            nextRight.cloneNode(true)

        );

        purchaseTurnBack.replaceChildren(

            currentLeft.cloneNode(true)

        );


        purchasePageTurn.classList.add("is-left");

        nextSpread.hidden = false;

        nextRight.style.visibility = "hidden";

    }


    /* Prepare spread layering */

    nextSpread.style.zIndex = "2";

    currentSpread.style.zIndex = "1";

    nextSpread.style.background = "transparent";

    nextSpread.style.boxShadow = "none";


    purchasePageTurn.hidden = false;


    /* Force browser layout before animation */

    void purchasePageTurn.offsetWidth;


    purchasePageTurn.classList.remove("no-transition");


    /* Execute page turn */

    if (direction === 1) {

        purchasePageTurn.classList.remove("is-right");

        purchasePageTurn.classList.add("is-left");

    } else {

        purchasePageTurn.classList.remove("is-left");

        purchasePageTurn.classList.add("is-right");

    }


    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    /* Finalize page turn */

    setTimeout(() => {

        currentSpread.hidden = true;

        nextSpread.hidden = false;


        nextLeft.style.visibility = "";

        nextRight.style.visibility = "";


        currentSpread.style.zIndex = "";

        nextSpread.style.zIndex = "";

        nextSpread.style.background = "";

        nextSpread.style.boxShadow = "";


        purchasePageTurn.hidden = true;


        purchaseTurnFront.replaceChildren();

        purchaseTurnBack.replaceChildren();


        purchasePageTurn.classList.remove(

            "is-left",

            "is-right"

        );


        activeBookPage = nextPage;

        isBookAnimating = false;

        purchaseBookClose.disabled = false;


        updateBookNavigation();


        console.log(

            "THUGIL — Active model:",

            selectedCollection.models[activeBookPage].number

        );

    }, reducedMotion ? 0 : PAGE_TURN_DURATION);

}


/* ========================================
   12. BOOK NAVIGATION ELEMENTS
======================================== */

const bookNavigation = document.getElementById(
    "purchase-book-navigation"
);

const bookPrev = document.getElementById(
    "book-prev"
);

const bookNext = document.getElementById(
    "book-next"
);

const bookPageCounter = document.getElementById(
    "book-page-counter"
);

const bookPageIndicators = document.getElementById(
    "book-page-indicators"
);


/* ========================================
   13. GENERATE BOOK PAGE INDICATORS
======================================== */

function generateBookIndicators() {

    if (!selectedCollection) {

        return;

    }


    bookPageIndicators.replaceChildren();


    selectedCollection.models.forEach((model, index) => {

        const indicator = document.createElement("span");

        indicator.className = "book-page-indicator";


        if (index === activeBookPage) {

            indicator.classList.add("is-active");

        }


        bookPageIndicators.appendChild(indicator);

    });

}

generateBookIndicators();


/* ========================================
   14. UPDATE BOOK NAVIGATION
======================================== */

function updateBookNavigation() {

    if (!selectedCollection) {

        return;

    }


    const totalPages = purchaseBookSpreads.length;


    const currentPage = String(

        activeBookPage + 1

    ).padStart(2, "0");


    const totalPageCount = String(

        totalPages

    ).padStart(2, "0");


    /* Update page counter */

    bookPageCounter.textContent =
        `${currentPage} / ${totalPageCount}`;


    /* Update navigation buttons */

    bookPrev.disabled =

        !isBookOpen ||

        isBookAnimating ||

        activeBookPage === 0;


    bookNext.disabled =

        !isBookOpen ||

        isBookAnimating ||

        activeBookPage === totalPages - 1;


    /* Update active indicator */

    bookPageIndicators.querySelectorAll(

        ".book-page-indicator"

    ).forEach((indicator, index) => {

        indicator.classList.toggle(

            "is-active",

            index === activeBookPage

        );

    });

}


/* ========================================
   15. BOOK NAVIGATION EVENTS
======================================== */

if (selectedCollection) {

    bookPrev.addEventListener("click", () => {

        turnBookPage(-1);

    });


    bookNext.addEventListener("click", () => {

        turnBookPage(1);

    });


    bookNavigation.hidden = true;

    updateBookNavigation();

}


/* ========================================
   16. DYNAMIC COLLECTION DESCRIPTION
======================================== */

function renderCollectionDescription() {

    if (
        !selectedCollection ||
        !selectedCollection.description
    ) {

        return;

    }


    const description = selectedCollection.description;


    document.getElementById(

        "collection-eyebrow"

    ).textContent = description.eyebrow;


    document.getElementById(

        "collection-heading-main"

    ).textContent = description.heading;


    document.getElementById(

        "collection-heading-accent"

    ).textContent = description.headingAccent;


    document.getElementById(

        "collection-intro"

    ).textContent = description.intro;


    /* Generate description paragraphs */

    const paragraphsContainer = document.getElementById(

        "collection-paragraphs"

    );


    paragraphsContainer.replaceChildren();


    description.paragraphs.forEach(paragraph => {

        const paragraphElement = document.createElement("p");

        paragraphElement.textContent = paragraph;

        paragraphsContainer.appendChild(paragraphElement);

    });


    /* Collection quote */

    document.getElementById(

        "collection-quote"

    ).textContent = `“${description.quote}”`;


    console.log(

        "THUGIL — Collection description rendered"

    );

}

renderCollectionDescription();


/* ========================================
   17. COLLECTION REVEAL ANIMATION
======================================== */

function initializeCollectionReveal() {

    if (!selectedCollection) {

        return;

    }


    const showcase = document.getElementById(

        "purchase-showcase"

    );


    if (!showcase) {

        return;

    }


    const reducedMotion = window.matchMedia(

        "(prefers-reduced-motion: reduce)"

    ).matches;


    if (
        reducedMotion ||
        !("IntersectionObserver" in window)
    ) {

        return;

    }


    /* Prepare staggered content */

    const revealItems = showcase.querySelectorAll(

        ".collection-eyebrow, " +

        ".collection-heading, " +

        ".collection-divider, " +

        ".collection-intro, " +

        ".collection-paragraphs p, " +

        ".collection-quote"

    );


    revealItems.forEach((item, index) => {

        item.classList.add("collection-reveal-item");

        item.style.setProperty(

            "--reveal-delay",

            `${300 + index * 140}ms`

        );

    });


    showcase.classList.add("reveal-ready");


    /* Observe collection visibility */

    const collectionObserver = new IntersectionObserver(

        entries => {

            entries.forEach(entry => {

                entry.target.classList.toggle(

                    "is-visible",

                    entry.isIntersecting

                );

            });

        },

        {

            threshold: 0,

            rootMargin: "0px"

        }

    );


    collectionObserver.observe(showcase);


    console.log(

        "THUGIL — Collection reveal initialized"

    );

}

initializeCollectionReveal();


/* ========================================
   18. DYNAMIC PURCHASE MODEL SELECTION
======================================== */

function initializePurchaseModels() {

    const modelSelect = document.getElementById(

        "order-model"

    );


    const orderSection = document.getElementById(

        "purchase-order-section"

    );


    if (
        !selectedCollection ||
        !selectedCollection.models.length
    ) {

        orderSection.hidden = true;

        return;

    }


    /* Clear existing options */

    modelSelect.replaceChildren();


    /* Generate model options */

    selectedCollection.models.forEach(model => {

        const option = document.createElement("option");

        option.value = model.number;

        option.textContent =
            `${model.number} — ${model.name}`;


        modelSelect.appendChild(option);

    });


    /* Select first model by default */

    modelSelect.value =
        selectedCollection.models[0].number;


    console.log(

        "THUGIL — Purchase models initialized:",

        modelSelect.options.length

    );

}

initializePurchaseModels();


/* ========================================
   19. PURCHASE FORM AND BOOKING CONFIRMATION
======================================== */

function initializeBookingForm() {

    const purchaseForm = document.getElementById(

        "purchase-form"

    );


    const buyButton = document.getElementById(

        "purchase-buy-button"

    );


    const orderSection = document.getElementById(

        "purchase-order-section"

    );


    const confirmationSection = document.getElementById(

        "booking-confirmation-section"

    );


    /* Handle form submission */

    purchaseForm.addEventListener("submit", event => {

        event.preventDefault();


        /* Validate form */

        if (!purchaseForm.reportValidity()) {

            return;

        }


        if (!selectedCollection || buyButton.disabled) {

            return;

        }


        /* Retrieve customer details */

        const customerName = document.getElementById(

            "customer-name"

        ).value.trim();


        /* Retrieve selected model */

        const modelNumber = document.getElementById(

            "order-model"

        ).value;


        const quantity = document.getElementById(

            "order-quantity"

        ).value;


        const selectedModel = selectedCollection.models.find(

            model => model.number === modelNumber

        );


        /* Validate selected model and quantity */

        if (

    !customerName ||

    !selectedModel ||

    !Number.isFinite(selectedModel.price) ||

    selectedModel.price <= 0 ||

    !["1", "2", "3", "4", "5"].includes(quantity)

) {

    alert("Please provide valid booking details.");

    return;

}

/* Calculate final booking amount */

const unitPrice = selectedModel.price;

const totalPrice = unitPrice * Number(quantity);


        /* Generate demo booking reference */

        const bookingReference = `THG-DEMO-${Date.now()}`;


        /* Populate booking confirmation */

        document.getElementById(

            "confirmation-reference"

        ).textContent = bookingReference;


        document.getElementById(

            "confirmation-unit-price"

        ).textContent = formatOrderPrice(unitPrice);


        document.getElementById(

            "confirmation-quantity"

        ).textContent = quantity;


        document.getElementById(

            "confirmation-total-price"

        ).textContent = formatOrderPrice(totalPrice);


        document.getElementById(

            "confirmation-customer"

        ).textContent = customerName;


        document.getElementById(

            "confirmation-collection"

        ).textContent = selectedCollection.title;


        document.getElementById(

            "confirmation-model-name"

        ).textContent = selectedModel.name;


        document.getElementById(

            "confirmation-model-number"

        ).textContent = selectedModel.number;


        /* Display individual saree price */

document.getElementById(

    "confirmation-unit-price"

).textContent = formatOrderPrice(unitPrice);


/* Display selected quantity */

document.getElementById(

    "confirmation-quantity"

).textContent = quantity;


/* Display final booking amount */

document.getElementById(

    "confirmation-total-price"

).textContent = formatOrderPrice(totalPrice);


        /* Prevent duplicate submission */

        buyButton.disabled = true;


        /* Hide purchase form section */

        orderSection.hidden = true;


        /* Display booking confirmation */

        confirmationSection.hidden = false;


        /* Trigger confirmation animation */

        confirmationSection.classList.add(

            "is-confirmed"

        );


        /* Scroll to confirmation */

        confirmationSection.scrollIntoView({

            behavior: window.matchMedia(

                "(prefers-reduced-motion: reduce)"

            ).matches ? "instant" : "smooth",

            block: "start"

        });


        /* Focus confirmation heading */

        document.getElementById(

            "booking-confirmation-title"

        ).focus({

            preventScroll: true

        });


        console.log(

            "THUGIL — Demo booking confirmed"

        );

    });


    /* Enable Buy Now after registering submission */

    if (
        selectedCollection &&
        selectedCollection.models.length
    ) {

        buyButton.disabled = false;

    }

}

initializeBookingForm();

/* ========================================
   20. DYNAMIC ORDER PRICE CALCULATION
======================================== */

const orderCurrencyFormatter = new Intl.NumberFormat("en-IN", {

    style: "currency",

    currency: "INR",

    minimumFractionDigits: 0,

    maximumFractionDigits: 0

});


/* Format Indian currency */

function formatOrderPrice(amount) {

    return orderCurrencyFormatter.format(amount);

}


/* Calculate and display order price */

function updateOrderPrice() {

    if (!selectedCollection) {

        return;

    }


    /* Retrieve selected model and quantity */

    const modelNumber = document.getElementById(
        "order-model"
    ).value;

    const quantity = Number(
        document.getElementById("order-quantity").value
    );


    /* Find selected saree */

    const selectedModel = selectedCollection.models.find(

        model => model.number === modelNumber

    );


    /* Retrieve pricing elements */

    const unitPriceElement = document.getElementById(
        "order-unit-price"
    );

    const quantityElement = document.getElementById(
        "order-summary-quantity"
    );

    const totalPriceElement = document.getElementById(
        "order-total-price"
    );


    /* Validate model, price and quantity */

    if (
        !selectedModel ||
        !Number.isFinite(selectedModel.price) ||
        selectedModel.price <= 0 ||
        !Number.isInteger(quantity) ||
        quantity < 1 ||
        quantity > 5
    ) {

        unitPriceElement.textContent = "Unavailable";

        quantityElement.textContent = "—";

        totalPriceElement.textContent = "Unavailable";

        return;

    }


    /* Calculate total amount */

    const unitPrice = selectedModel.price;

    const totalPrice = unitPrice * quantity;


    /* Update order summary */

    unitPriceElement.textContent =
        formatOrderPrice(unitPrice);

    quantityElement.textContent =
        quantity;

    totalPriceElement.textContent =
        formatOrderPrice(totalPrice);

}


/* ========================================
   21. DYNAMIC PRICE EVENT LISTENERS
======================================== */

function initializeOrderPricing() {

    if (!selectedCollection) {

        return;

    }


    const modelSelect = document.getElementById(
        "order-model"
    );

    const quantitySelect = document.getElementById(
        "order-quantity"
    );


    /* Update price when model changes */

    modelSelect.addEventListener(

        "change",

        updateOrderPrice

    );


    /* Update price when quantity changes */

    quantitySelect.addEventListener(

        "change",

        updateOrderPrice

    );


    /* Display initial price on page load */

    updateOrderPrice();


    console.log(
        "THUGIL — Dynamic order pricing initialized"
    );

}

initializeOrderPricing();