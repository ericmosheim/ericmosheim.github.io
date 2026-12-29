// ERIC MOSHEIM SITE CONTENT
// To add a project: put its images in the img folder (name them like my-new-piece-1.jpg, my-new-piece-2.jpg),
// then copy any project block below, paste it at the end of the list (add a comma between blocks) and edit it.
//   section: "furniture", "lighting", "objects", "curated" or "prints"
//   hidden: true keeps a project in this file but off the site. Delete that line to bring it back.
//   date: "YYYY-MM" decides the order (newest first)
//   specs: the small gray label/value rows under the paragraph. Add or delete rows freely.
//   images: lead image first.
// To remove a project, delete its block. Keep all commas and quotation marks as they are.
// Optional "flow" on an item sets the project page layout: a list of blocks shown in the middle column.
// Block types: title, img (src, optional ratio like "3/2"), text (optional paras), specs, rule (optional label), row (row of images).
// Any block can carry "stage": an image, or {"layout":"row"|"col","images":[...]}. The right column fades to it when that block scrolls into view.
// Without "flow", the page is: title with image 1 on the right, image 2 as a break, text, specs, then remaining images.
window.SITE_DATA = {
  "site": {
    "name": "Eric Mosheim",
    "portrait": "img/eric-portrait.jpg",
    "cv": "",
    "about": "Eric Mosheim's work explores the relationships between people, objects, and the worlds they inhabit.",
    "email": "ericmosheim@gmail.com",
    "instagram": "https://instagram.com/ericmosh",
    "exhibitions": [

    ]
  },
  "items": [
    {
      "slug": "history-as-mentor",
      "section": "objects",
      "title": "History as Mentor",
      "subtitle": "",
      "date": "2024-05",
      "season": "Spring 2024",
      "roomy": true,
      "specs": [],
      "text": [
        "I understand a mentor to be someone who teaches that which can only be discovered. For my thesis at Parsons, I developed a curriculum through which historical figures could act as mentors in the design process."
      ],
      "images": [
        {
          "src": "img/thesis-acetate.jpg",
          "cap": ""
        }
      ],
      "placeholders": 0,
      "caps": {},
      "flow": [
        {
          "type": "title",
          "stage": {
            "src": "img/thesis-acetate.jpg",
            "zoom": true
          }
        },
        {
          "type": "text"
        },
        {
          "type": "text",
          "head": "Method",
          "paras": [
            "I began by collecting objects that had influenced me throughout my time at Parsons. I thought of each as the tip of an iceberg, beneath which lay its making, its conception, and the life of its maker. I read about each person’s life, taking from it an idea that resonated with me, and made a study object through which to explore that idea. Together, these studies formed a kind of cabinet of curiosities, a collection of thoughts from which I designed the [Tool Shelf](#tool-shelf).",
            "In formalizing this largely intuitive process, I hoped to offer others a sense of direction while leaving the discoveries to them. The curriculum begins with an object you intend to make and ends with one informed by your discoveries."
          ]
        },
        {
          "type": "text",
          "head": "Simple",
          "cut": "img/thesis-cut-simple.webp",
          "label": " ",
          "paras": [
            "“Do all your work as though you had a thousand years to live, and as you would if you knew you must die tomorrow.” — Mother Ann Lee",
            "I was drawn to the Shakers’ spiritual devotion to making. Thinking about what simplicity might mean in my own practice, I began to question my dependence on manufactured fasteners and adhesives. I adapted a traditional woodworking joint, the tusk tenon, to join wood and steel."
          ],
          "stage": {
            "layout": "car",
            "images": [
              {
                "src": "img/thesis-simple-1.jpg"
              },
              {
                "src": "img/thesis-simple-2.jpg"
              }
            ],
            "zoom": true
          }
        },
        {
          "type": "text",
          "head": "Individual",
          "cut": "img/thesis-cut-individual.webp",
          "paras": [
            "I was drawn to the individuality of Charles Rohlfs’ furniture, both in its form and in the presence of its maker. Interested in how I might physically imbue an object with something of myself, I hammered a piece of steel by hand. I then polished it, giving each hammer mark a place in the finished surface."
          ],
          "stage": {"layout": "car", "images": [{"src": "img/thesis-individual-1.jpg"}], "zoom": true}
        },
        {
          "type": "text",
          "head": "Universal",
          "cut": "img/thesis-cut-universal.webp",
          "paras": [
            "I was first drawn to Gerrit Rietveld’s Crate Chair and the instructions he provided for making it yourself. In reading about Rietveld and De Stijl, I became interested in the pursuit of a universal truth, the idea of designing ‘the’ chair. I came to understand universality as the ability to accommodate individuality. This study pairs readily available pine with a steel clamp that allows its height to be adjusted."
          ],
          "stage": {"layout": "car", "images": [{"src": "img/thesis-universal-1.jpg"}, {"src": "img/thesis-universal-2.jpg"}], "zoom": true}
        },
        {
          "type": "text",
          "head": "Organic",
          "cut": "img/thesis-cut-organic.webp",
          "paras": [
            "I was introduced to Alvar Aalto’s work after making my [Burst Lamp](#burst), through a shared interest in bent lamination. In reading about Alvar and his wife and collaborator, Aino Aalto, I became interested in the organic qualities of their work. I explored the organic through both form and process, allowing the dish to take shape intuitively as I hammered it. To give movement to an already undulating surface, I mounted it on a ball joint of my own making."
          ],
          "stage": {
            "layout": "car",
            "images": [
              {
                "src": "img/thesis-organic-1.jpg"
              },
              {
                "src": "img/thesis-organic-2.jpg"
              }
            ],
            "zoom": true
          }
        },
        {
          "type": "text",
          "head": "Harmony",
          "cut": "img/thesis-cut-harmony.webp",
          "paras": [
            "Reading about Isamu Noguchi’s life and his friendship with Buckminster Fuller, I became interested in Noguchi’s ability to find harmony in his surroundings, wherever he found himself. I made a percussion instrument pairing a hammered dish with a geometric counterpart, a nod to Fuller’s geodesic domes. The walnut I found on my way to school happened to have a knot whose opening accommodated the brass rod."
          ],
          "stage": {"layout": "car", "images": [{"src": "img/thesis-harmony-1.jpg"}], "zoom": true}
        }
      ]
    },
    {
      "slug": "tool-shelf",
      "layout": "gallery",
      "section": "furniture",
      "title": "Tool Shelf",
      "subtitle": "",
      "date": "2024-05",
      "season": "Spring 2024",
      "specs": [
        [
          "Materials",
          "Pine, Walnut, Steel"
        ]
      ],
      "text": [
        "Coming to the end of my time at Parsons, I wanted to make myself a place to continue making and learning. A portable woodshop and library. Throughout my thesis, [History as Mentor](#history-as-mentor), I had come to understand reading as a means of making, and making as a means of learning. Books hang the way tools do, and tools sit on the shelf the way books do.",
        "The shelves are made of insect-riddled walnut from a tree that fell on Tyler Kelley’s property in West Virginia. The top drawer, made of pine, is the brain of the Tool Shelf. It holds an archive of my filled sketchbooks and notebooks. Above it, a surface for the next one."
      ],
      "images": [
        {
          "src": "img/tool-shelf-1.jpg",
          "cap": ""
        },
        {
          "src": "img/tool-shelf-2.jpg",
          "cap": ""
        },
        {
          "src": "img/tool-shelf-3.jpg",
          "cap": ""
        },
        {
          "src": "img/tool-shelf-4.jpg",
          "cap": ""
        }
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "horse-altar",
      "layout": "gallery",
      "section": "objects",
      "title": "Horse Altar",
      "subtitle": "",
      "date": "2026-12",
      "season": "Winter 2026",
      "specs": [
        [
          "Materials",
          "Iroko, Walnut, Brass, Hardware, Found Objects"
        ],
        [
          "Exhibited",
          "Horse show, Joint NYC, December 12, 2026"
        ],
        [
          "Dimensions",
          "20 x 17 x 9 in"
        ]
      ],
      "text": [
        "An altar defined as an index.",
        "Conversations about how many bands have “horse” in their name led me to make a small index of the horse’s presence in culture. The hand-carved frame and hammered brass knob borrow from a rustic aesthetic I associate with horses. Behind the door’s carved halftone portrait are CDs referencing horses in their band names or album titles, a horseshoe found on a hike with my family, a knight from a chess set, a wind-up toy horse, and hay."
      ],
      "images": [
        {
          "src": "img/horse-altar-1.jpg",
          "cap": ""
        },
        {
          "src": "img/horse-altar-2.jpg",
          "cap": ""
        },
        {
          "src": "img/horse-altar-3.jpg",
          "cap": "",
          "zoom": true
        },
        {
          "src": "img/horse-altar-4.jpg",
          "cap": "The altar in Joint NYC."
        }
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "sun-and-moon",
      "section": "objects",
      "title": "Sun and Moon",
      "subtitle": "",
      "date": "2026-11",
      "season": "2026",
      "specs": [
        ["Materials", "[confirm]"],
        ["Exhibited", "Ornament sale, Fredericks and Mae"],
        ["Dimensions", "[confirm]"]
      ],
      "text": ["A sun and a moon, both lit, made for the Fredericks and Mae ornament sale."],
      "images": [
        {"src": "img/sun-and-moon-2.jpg", "cap": ""},
        {"src": "img/sun-and-moon-1.jpg", "cap": ""},
        {"src": "img/sun-and-moon-3.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "fossil-mount",
      "homeCrop": "50% 50%",
      "layout": "gallery",
      "section": "lighting",
      "title": "Fossil Mount",
      "subtitle": "",
      "date": "2026-05",
      "season": "2026",
      "specs": [
        [
          "Materials",
          "Coral Fossil, Aluminum, Diffusion Paper, Hardware"
        ],
        [
          "Dimensions",
          "5 x 5 x 4 in"
        ]
      ],
      "text": [
        "A mounted piece of fossilized coral found while walking along the beach at Sandy Hook in northern New Jersey. Drawing from museum artifact mounting techniques, I shaped two arms to hold the coral in front of an aluminum plate with a diffusion shade. With the light off, the fossil is on display. With the light on, its internal structure is revealed."
      ],
      "images": [
        {
          "src": "img/coral-fossil-light-1.jpg",
          "cap": ""
        },
        {
          "src": "img/coral-fossil-light-2.jpg",
          "cap": ""
        },
        {
          "src": "img/coral-fossil-light-4.jpg",
          "cap": ""
        },
        {
          "src": "img/coral-fossil-light-3.jpg",
          "cap": ""
        }
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "assemblage-wall-hook",
      "section": "objects",
      "title": "Assemblage Wall Hook",
      "subtitle": "",
      "date": "2026-03",
      "season": "Spring 2026",
      "specs": [
        ["Materials", "[confirm]"],
        ["Exhibited", "Apparatus: Hooks Made From Waste, Estúdio Morto Vivo, Porto"],
        ["Dimensions", "[confirm]"]
      ],
      "text": ["A wall hook assembled from scrap, made for Apparatus, a show of hooks made from waste."],
      "images": [
        {"src": "img/assemblage-wall-hook-1.jpg", "cap": ""},
        {"src": "img/assemblage-wall-hook-2.jpg", "cap": ""},
        {"src": "img/assemblage-wall-hook-3.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "ash-light",
      "layout": "gallery",
      "section": "lighting",
      "title": "Ash Light",
      "subtitle": "",
      "date": "2024-03",
      "season": "Spring 2024",
      "specs": [
        [
          "Materials",
          "Ash, Paper, Hardware"
        ],
        [
          "Dimensions",
          "14 x 4 x 4 in"
        ]
      ],
      "text": [
        "Tyler Kelley, who I often worked alongside in the woodshop, takes fallen trees from his property in West Virginia to a local Amish mill and brings the lumber back to New York. Much of the ash is too riddled with insect holes for his liking. I took a particular liking to a discarded block of it. The shade is made of strips planed thin enough to diffuse light through the wood, while hard light passes through the insect holes."
      ],
      "images": [
        {
          "src": "img/ash-light-1.jpg",
          "cap": ""
        },
        {
          "src": "img/ash-light-2.jpg",
          "cap": ""
        },
        {
          "src": "img/ash-light-3.jpg",
          "cap": ""
        },
        {
          "src": "img/ash-light-4.jpg",
          "cap": ""
        }
      ],
      "heroPos": "50% 0%",
      "placeholders": 0,
      "caps": {},
      "flow": [
        {
          "type": "title",
          "stage": {
            "src": "img/ash-light-1.jpg"
          }
        },
        {
          "type": "text"
        },
        {
          "type": "specs"
        },
        {
          "type": "img",
          "src": "img/ash-light-2.jpg"
        },
        {
          "type": "img",
          "src": "img/ash-light-3.jpg"
        },
        {
          "type": "img",
          "src": "img/ash-light-4.jpg"
        }
      ]
    },
    {
      "slug": "exquisite-corpse",
      "section": "curated",
      "title": "Exquisite Corpse",
      "subtitle": "",
      "date": "2025-06",
      "season": "Summer 2025",
      "specs": [
        [
          "Designers",
          "Christian Borger, Luke Malaney, Kira Wilson, Sam Stewart, Andres Tawil, Gregory Beson, James Bouche, Jisu Jung, Jessica Song, Elana Kates, Madeleine Young, Hannah Bigeleisen, Steven Bukowski, Thomas Yang, Mitchell Hiers, Brian Broker, Nat Hilton, Jade Freed, Max Giesecke, Michael Leach, Basia Pruszyńska, Outgoing HQ, Webb Hunt, Weston Rivell, Elise Malterre, Sophie Colle, Brian Welch, Liam Mahoney, Matt Riley, John Grund, Nifemi Ogunro, Cultivation Objects, Max Hurley, Zane Keating-Bell, Eric Mosheim, Alexis and Ginger, Kylie Mitchell, Molly Martin, Christie Keshet"
        ]
      ],
      "text": [
        "Exquisite Corpse was a furniture experiment I curated with Max Hurley, adapting the Surrealist drawing game of the same name to the three-legged stool. We invited 39 designers working in New York City, at different stages of their careers, to each design and make a single stool leg without seeing the others. The only requirement was that it be 15 inches tall.",
        "We made the seats. To keep the combinations a surprise even to us, we grouped the legs in threes in the order they arrived. Together, the 13 stools form a collective portrait of a small part of New York’s design community."
      ],
      "images": [
        {
          "src": "img/exquisite-corpse-1.jpg",
          "cap": ""
        }
      ],
      "placeholders": 0,
      "caps": {},
      "flow": [
        {
          "type": "title",
          "stage": {
            "layout": "car",
            "images": [
              {
                "src": "img/ec/h00.webp"
              },
              {
                "src": "img/ec/h01.webp"
              },
              {
                "src": "img/ec/h02.webp"
              },
              {
                "src": "img/ec/h03.webp"
              }
            ]
          }
        },
        {
          "type": "text",
          "doc": "invitation"
        },
        {
          "type": "text",
          "label": "Opening, June 14",
          "paras": [],
          "rows": [
            [
              "Curated by",
              "Eric Mosheim and Max Hurley"
            ],
            [
              "Venue",
              "Fredericks & Mae"
            ],
            [
              "Address",
              "6 Allen Street, New York"
            ],
            [
              "Exhibition",
              "June 14 – July 12, 2025"
            ],
            [
              "Participants",
              "39 designers"
            ]
          ],
          "doc": "flyer",
          "stage": {
            "layout": "car",
            "images": [
              {
                "src": "img/ec/O04.webp"
              },
              {
                "src": "img/ec/O01.webp"
              },
              {
                "src": "img/ec/O02.webp"
              },
              {
                "src": "img/ec/O00.webp"
              },
              {
                "src": "img/ec/O03.webp"
              }
            ]
          }
        },
        {
          "type": "text",
          "label": "Individual legs",
          "paras": [
            "My leg was inspired by the way sun shines through a dust collector's hose. The light activates when sat on. It stands alongside Alexis and Ginger’s and Zane Keating-Bell’s legs."
          ],
          "rows": [
            [
              "Materials",
              "Dust Hose, Acrylic, Silicone, LEDs"
            ]
          ],
          "stage": {
            "layout": "car",
            "images": [
              {
                "src": "img/ec/l27.webp",
                "name": "Eric Mosheim"
              },
              {
                "src": "img/ec/l28.webp",
                "name": "Alexis and Ginger"
              },
              {
                "src": "img/ec/l29.webp",
                "name": "Zane Keating-Bell"
              },
              {
                "src": "img/ec/l00.webp",
                "name": "Sophie Colle"
              },
              {
                "src": "img/ec/l01.webp",
                "name": "Brian Welch"
              },
              {
                "src": "img/ec/l02.webp",
                "name": "Elise Malterre"
              },
              {
                "src": "img/ec/l03.webp",
                "name": "Sam Stewart"
              },
              {
                "src": "img/ec/l04.webp",
                "name": "Andres Tawil"
              },
              {
                "src": "img/ec/l05.webp",
                "name": "Gregory Beson"
              },
              {
                "src": "img/ec/l06.webp",
                "name": "Liam Mahoney"
              },
              {
                "src": "img/ec/l07.webp",
                "name": "Matt Riley"
              },
              {
                "src": "img/ec/l08.webp",
                "name": "John Grund"
              },
              {
                "src": "img/ec/l09.webp",
                "name": "Elana Kates"
              },
              {
                "src": "img/ec/l10.webp",
                "name": "Hannah Bigeleisen"
              },
              {
                "src": "img/ec/l11.webp",
                "name": "Madeleine Young"
              },
              {
                "src": "img/ec/l12.webp",
                "name": "Christian Borger"
              },
              {
                "src": "img/ec/l13.webp",
                "name": "Kira Wilson"
              },
              {
                "src": "img/ec/l14.webp",
                "name": "Luke Malaney"
              },
              {
                "src": "img/ec/l15.webp",
                "name": "Max Hurley"
              },
              {
                "src": "img/ec/l16.webp",
                "name": "Nifemi Ogunro"
              },
              {
                "src": "img/ec/l17.webp",
                "name": "Cultivation Objects"
              },
              {
                "src": "img/ec/l18.webp",
                "name": "Thomas Yang"
              },
              {
                "src": "img/ec/l19.webp",
                "name": "Mitchell Hiers"
              },
              {
                "src": "img/ec/l20.webp",
                "name": "Steven Bukowski"
              },
              {
                "src": "img/ec/l21.webp",
                "name": "Jessica Song"
              },
              {
                "src": "img/ec/l22.webp",
                "name": "Jisu Jung"
              },
              {
                "src": "img/ec/l23.webp",
                "name": "James Bouche"
              },
              {
                "src": "img/ec/l24.webp",
                "name": "Michael Leach"
              },
              {
                "src": "img/ec/l25.webp",
                "name": "Basia Pruszyńska"
              },
              {
                "src": "img/ec/l26.webp",
                "name": "Max Giesecke"
              },
              {
                "src": "img/ec/l30.webp",
                "name": "Brian Broker"
              },
              {
                "src": "img/ec/l31.webp",
                "name": "Nat Hilton"
              },
              {
                "src": "img/ec/l32.webp",
                "name": "Jade Freed"
              },
              {
                "src": "img/ec/l33.webp",
                "name": "Weston Rivell"
              },
              {
                "src": "img/ec/l34.webp",
                "name": "Webb Hunt"
              },
              {
                "src": "img/ec/l35.webp",
                "name": "Outgoing HQ"
              },
              {
                "src": "img/ec/l36.webp",
                "name": "Molly Martin"
              },
              {
                "src": "img/ec/l37.webp",
                "name": "Christie Keshet"
              },
              {
                "src": "img/ec/l38.webp",
                "name": "Kylie Mitchell"
              }
            ]
          }
        },
        {
          "type": "legIndex"
        }
      ],
      "roomy": true,
      "legs": [
        {
          "src": "img/ec/l27.webp",
          "name": "Eric Mosheim"
        },
        {
          "src": "img/ec/l28.webp",
          "name": "Alexis and Ginger"
        },
        {
          "src": "img/ec/l29.webp",
          "name": "Zane Keating-Bell"
        },
        {
          "src": "img/ec/l00.webp",
          "name": "Sophie Colle"
        },
        {
          "src": "img/ec/l01.webp",
          "name": "Brian Welch"
        },
        {
          "src": "img/ec/l02.webp",
          "name": "Elise Malterre"
        },
        {
          "src": "img/ec/l03.webp",
          "name": "Sam Stewart"
        },
        {
          "src": "img/ec/l04.webp",
          "name": "Andres Tawil"
        },
        {
          "src": "img/ec/l05.webp",
          "name": "Gregory Beson"
        },
        {
          "src": "img/ec/l06.webp",
          "name": "Liam Mahoney"
        },
        {
          "src": "img/ec/l07.webp",
          "name": "Matt Riley"
        },
        {
          "src": "img/ec/l08.webp",
          "name": "John Grund"
        },
        {
          "src": "img/ec/l09.webp",
          "name": "Elana Kates"
        },
        {
          "src": "img/ec/l10.webp",
          "name": "Hannah Bigeleisen"
        },
        {
          "src": "img/ec/l11.webp",
          "name": "Madeleine Young"
        },
        {
          "src": "img/ec/l12.webp",
          "name": "Christian Borger"
        },
        {
          "src": "img/ec/l13.webp",
          "name": "Kira Wilson"
        },
        {
          "src": "img/ec/l14.webp",
          "name": "Luke Malaney"
        },
        {
          "src": "img/ec/l15.webp",
          "name": "Max Hurley"
        },
        {
          "src": "img/ec/l16.webp",
          "name": "Nifemi Ogunro"
        },
        {
          "src": "img/ec/l17.webp",
          "name": "Cultivation Objects"
        },
        {
          "src": "img/ec/l18.webp",
          "name": "Thomas Yang"
        },
        {
          "src": "img/ec/l19.webp",
          "name": "Mitchell Hiers"
        },
        {
          "src": "img/ec/l20.webp",
          "name": "Steven Bukowski"
        },
        {
          "src": "img/ec/l21.webp",
          "name": "Jessica Song"
        },
        {
          "src": "img/ec/l22.webp",
          "name": "Jisu Jung"
        },
        {
          "src": "img/ec/l23.webp",
          "name": "James Bouche"
        },
        {
          "src": "img/ec/l24.webp",
          "name": "Michael Leach"
        },
        {
          "src": "img/ec/l25.webp",
          "name": "Basia Pruszyńska"
        },
        {
          "src": "img/ec/l26.webp",
          "name": "Max Giesecke"
        },
        {
          "src": "img/ec/l30.webp",
          "name": "Brian Broker"
        },
        {
          "src": "img/ec/l31.webp",
          "name": "Nat Hilton"
        },
        {
          "src": "img/ec/l32.webp",
          "name": "Jade Freed"
        },
        {
          "src": "img/ec/l33.webp",
          "name": "Weston Rivell"
        },
        {
          "src": "img/ec/l34.webp",
          "name": "Webb Hunt"
        },
        {
          "src": "img/ec/l35.webp",
          "name": "Outgoing HQ"
        },
        {
          "src": "img/ec/l36.webp",
          "name": "Molly Martin"
        },
        {
          "src": "img/ec/l37.webp",
          "name": "Christie Keshet"
        },
        {
          "src": "img/ec/l38.webp",
          "name": "Kylie Mitchell"
        }
      ],
      "lit": "img/exquisite-corpse-5.jpg"
    },
    {
      "slug": "birch-table",
      "layout": "gallery",
      "section": "furniture",
      "title": "Birch Table",
      "subtitle": "",
      "date": "2023-03",
      "season": "Spring 2023",
      "specs": [
        ["Materials", "Maple, Steel Rod, Birch Logs"]
      ],
      "text": [
        "Growing up on the West Coast, I rarely encountered birch trees. I was particularly taken with a set of birch logs Emma-Cecelia Moran brought me from her home in Minnesota. Familiar with the use of steel to lend rigidity to wood, as in the truss rod of a guitar neck, I ran a steel rod the length of each log, giving the table its structure and letting the legs remain logs."
      ],
      "images": [
        {"src": "img/birch-table-1.jpg", "cap": ""},
        {"src": "img/birch-table-3.jpg", "cap": ""},
        {"src": "img/birch-table-2.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "from-scratch",
      "hidden": true,
      "section": "furniture",
      "title": "From Scratch",
      "subtitle": "",
      "date": "2023-09",
      "season": "Fall 2023",
      "specs": [
        ["Materials", "Recycled Paper, Rice Glue, Milkweed, Wool Roving"]
      ],
      "text": [
        "A collaboration with [Thomas Granger](https://thomasgrangerdesign.com/), who made the felt and the graphic identity, including the field guide.",
        "What does it mean to make “from scratch”? To find out, Thomas and I made a chair with every material produced ourselves, from the most basic level. Controlling the source and lifecycle of each material made it trustworthy. Instead of buying wood and unknowingly supporting a timber industry with many environmental shortcomings, I developed a paper pulp composite from recycled paper and rice glue to take on the characteristics of wood. Thomas wet felted wool roving and milkweed seed fiber into a modular cushion.",
        "I built the wooden prototype shown here, dressed with Thomas’s felt. The pulp samples are my material studies."
      ],
      "images": [
        {"src": "img/from-scratch-1.jpg", "cap": ""},
        {"src": "img/from-scratch-2.jpg", "cap": ""},
        {"src": "img/from-scratch-3.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "ark",
      "section": "objects",
      "title": "Ark",
      "subtitle": "",
      "date": "2023-10",
      "season": "Fall 2023",
      "specs": [],
      "text": [
        "A dream cap, a talisman, a vestment, and an ark to carry them. Made for Robert Kirkbride’s Poetics of Design course at Parsons, each object was an opportunity to explore my understanding of design as an unspoken dialogue between the maker, the user, and the object itself. The dream cap allows me to alternate between looking closely and seeing the bigger picture. The talisman, carved from a pear tree branch and inlaid with brass, is an object for thinking through touch. The vestment is a screen-printed translation of William Wordsworth’s “My Heart Leaps Up,” made to aid in its recitation. In the ark, the metal cap rests in wood, the wooden talisman rests in metal, and the vestment serves as a veil for both. The process informed my manifesto, [Design as Unspoken Dialogue](design-as-unspoken-dialogue.pdf)."
      ],
      "images": [
        {"src": "img/ark-1.jpg", "cap": "Ark"},
        {"src": "img/ark-2.jpg", "cap": ""},
        {"src": "img/ark-3.jpg", "cap": ""},
        {"src": "img/ark-4.jpg", "cap": "Talisman"},
        {"src": "img/ark-5.jpg", "cap": "Vestment"}
      ],
      "placeholders": 0,
      "caps": {},
      "hover": "img/ark-pdf.jpg",
      "heroEmbed": {"src": "design-as-unspoken-dialogue.pdf", "label": "Design as Unspoken Dialogue (PDF)", "pages": ["img/ark-book-1.jpg","img/ark-book-2.jpg","img/ark-book-3.jpg","img/ark-book-4.jpg","img/ark-book-5.jpg","img/ark-book-6.jpg","img/ark-book-7.jpg","img/ark-book-8.jpg"]}
    },
    {
      "slug": "ad-hoc",
      "section": "objects",
      "title": "Ad Hoc",
      "subtitle": "",
      "date": "2023-05",
      "season": "Spring 2023",
      "specs": [
        ["Materials", "Street Wood, Hardware"]
      ],
      "text": ["Inspired by my visits to [Skilset](https://www.instagram.com/skilset/) in Brooklyn, I decided to harvest the fruits of the street (litter) and design and make a coat rack from it. Thanks to National Grid’s “kindness” in abandoning this plank in front of my building, I had my opportunity. With only my trusty jobsite table saw, I split the plank into four triangular beams, a lap-joint foot, and eight hooks. The pieces fit together with just two bolts in a cross formation."],
      "images": [
        {"src": "img/ad-hoc-1.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "rocking-stool",
      "layout": "gallery",
      "galleryN": 4,
      "section": "furniture",
      "title": "Rocking Stool",
      "subtitle": "",
      "date": "2023-04",
      "season": "Spring 2023",
      "specs": [
        ["Materials", "Red Oak, Walnut"]
      ],
      "text": [
        "I wanted to see how much of a stool’s structure I could make from steam-bent wood. The curves lent themselves to a rocking stool, its geometry largely determined by the need for rigidity. I became interested in the idea that, in temporarily reanimating the wood, I had given movement to the otherwise fairly static act of sitting."
      ],
      "images": [
        {"src": "img/rocking-stool-1.jpg", "cap": ""},
        {"src": "img/rocking-stool-2.jpg", "cap": ""},
        {"src": "img/rocking-stool-3.jpg", "cap": ""},
        {"src": "img/rocking-stool-4.jpg", "cap": ""},
        {"src": "img/rocking-stool-5.mp4", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "grandpa-in-the-woods",
      "section": "prints",
      "title": "Grandpa in the Woods",
      "subtitle": "",
      "date": "2023-06",
      "season": "",
      "specs": [
        ["Technique", "printed on reclaimed industrial waste"]
      ],
      "text": [],
      "images": [
        {"src": "img/grandpa-in-the-woods-1.jpg", "cap": ""},
        {"src": "img/grandpa-in-the-woods-2.jpg", "cap": ""},
        {"src": "img/grandpa-in-the-woods-3.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "king-david",
      "section": "prints",
      "title": "King David",
      "subtitle": "",
      "date": "2023-05",
      "season": "",
      "specs": [
        ["Technique", "on glass"]
      ],
      "text": [],
      "images": [
        {"src": "img/king-david-1.jpg", "cap": ""},
        {"src": "img/king-david-2.jpg", "cap": ""},
        {"src": "img/king-david-3.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "vessel-chair",
      "homeCrop": "46% 50%",
      "layout": "gallery",
      "section": "furniture",
      "title": "Vessel Chair",
      "subtitle": "",
      "date": "2022-11",
      "season": "2022",
      "specs": [
        ["Materials", "PVC, Walnut, Internal Straw Apparatus"]
      ],
      "text": [
        "In response to a prompt by Allan Wexler to design a vessel to transport water from one point to another, I chose the second point to be my mouth. I became interested in what other purposes the structure of a chair might serve. The hollow space within its structure becomes useful, and the act of sitting becomes connected to another everyday bodily need. Made of food-safe PVC, the chair holds a day’s worth of drinking water. An internal straw reaches the bottom of each of its four legs, and walnut is used wherever the body meets the chair."
      ],
      "images": [
        {"src": "img/vessel-chair-1.jpg", "cap": ""},
        {"src": "img/vessel-chair-2.jpg", "cap": ""},
        {"src": "img/vessel-chair-3.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "jan-chair",
      "section": "furniture",
      "title": "Jan Chair",
      "subtitle": "",
      "date": "2022-10",
      "season": "Fall 2022",
      "specs": [
        ["Materials", "Walnut, Steel, Hand-Dyed Canvas"]
      ],
      "text": ["What chair is needed today? To answer this question, I explored furniture that aids recovery, which felt especially pertinent as we navigated strict COVID regulations. I drew inspiration from the Adirondack chair, used as a therapeutic tool for tuberculosis in the 19th century. It was made to be “simple but comfortable” and to “open your chest up.” Adapting this idea to the insecure post-COVID environment, I set out to fuse therapeutic aid with a throne. Beyond literally opening the chest, the design intends to revitalize it, to “pump your chest.”"],
      "images": [
        {"src": "img/jan-chair-1.jpg", "cap": ""},
        {"src": "img/jan-chair-2.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "burst",
      "layout": "gallery",
      "galleryN": 2,
      "section": "lighting",
      "title": "Burst",
      "subtitle": "",
      "date": "2022-05",
      "season": "2022",
      "specs": [
        ["Materials", "Poplar, Hardware"]
      ],
      "text": [
        "I was drawn to the atmosphere of Gakuryū Ishii’s 1982 film Burst City, particularly the way hard light appeared through dust and steam. Through a series of cardboard models, I explored how I might achieve a sense of diffusion while retaining the qualities of hard light. Using just two bending molds, I laminated strips of poplar into curves that obscure the bulb from view while allowing uninterrupted shafts of light to escape."
      ],
      "images": [
        {"src": "img/burst-2.jpg", "cap": ""},
        {"src": "img/burst-1.jpg", "cap": ""},
        {"title": " "},
        {"row": [{"src": "img/burst-4.jpg", "cap": "Cardboard prototype"}, {"src": "img/burst-5.jpg", "cap": "Burst City"}], "cap": "", "zoom": true}
      ],
      "placeholders": 0,
      "caps": {}
    },
    {
      "slug": "mosh-logo",
      "section": "prints",
      "title": "MOSH Logo",
      "subtitle": "",
      "date": "2023-04",
      "season": "",
      "specs": [
        ["Technique", "on felt, cover of the From Scratch process book"]
      ],
      "text": [],
      "images": [
        {"src": "img/mosh-logo-1.jpg", "cap": ""},
        {"src": "img/mosh-logo-2.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "mom-and-dad",
      "section": "prints",
      "title": "Mom and Dad in Golden Gate Park",
      "subtitle": "",
      "date": "2023-03",
      "season": "",
      "specs": [
        ["Technique", "in a homemade walnut and mahogany frame"]
      ],
      "text": [],
      "images": [
        {"src": "img/mom-and-dad-1.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "my-buddy-tombo",
      "section": "prints",
      "title": "My Buddy Tombo",
      "subtitle": "",
      "date": "2023-02",
      "season": "",
      "specs": [
        ["Technique", "blockprint on Japanese masa paper"]
      ],
      "text": [],
      "images": [
        {"src": "img/my-buddy-tombo-1.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    },
    {
      "slug": "hey-bud",
      "section": "prints",
      "title": "Hey Bud",
      "subtitle": "",
      "date": "2023-01",
      "season": "",
      "specs": [
        ["Technique", "from a found image of a happy guy"]
      ],
      "text": [],
      "images": [
        {"src": "img/hey-bud-1.jpg", "cap": ""},
        {"src": "img/hey-bud-2.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "hidden": true
    }
  ]
};

