// Everything the site says and shows. Easiest to change at ericmosheim.com/admin.
// To edit by hand: keep every comma and quotation mark, and use only double quotes. No comments inside the { }.
//
// site.theme      colors and fonts           site.home   rows of photos on the home page (a list inside a row is a stack)
// site.about      the About page and exhibitions
// items           the projects. date ("2026-12") sets the order, newest first. "hidden": true takes one off the site.
//   text          paragraphs. [words](#slug) links to a project, [words](https://...) to anything else.
//   opening       true makes the first paragraph a large opening line
//   images        the project's photos: src, caption (shown), alt (describes the photo for Google and screen readers)
//   plan          where the photos go: lead is the large one beside the text, then rows. Without a plan it is laid out by itself.
//   card / hover  the photo on the home page / the photo shown when its name is hovered
window.SITE_DATA = {
  "site": {
    "name": "Eric Mosheim",
    "description": "Eric Mosheim is a designer and maker in Brooklyn. Furniture, lighting, objects and curation.",
    "statement": "Eric Mosheim’s work explores the relationships between people, objects, and the worlds they inhabit.",
    "email": "ericmosheim@gmail.com",
    "instagram": "https://instagram.com/ericmosh",
    "theme": {
      "paper": "#f4f2e9",
      "main": "#263ea1",
      "ink": "#23231f",
      "headings": "Space Grotesk",
      "reading": "Fraunces"
    },
    "home": [
      [
        "horse-altar",
        [
          "fossil-mount",
          "exquisite-corpse"
        ]
      ],
      [
        "tool-shelf",
        "history-as-mentor",
        "ash-light"
      ],
      [
        "ark",
        "rocking-stool"
      ],
      [
        "birch-table",
        "vessel-chair",
        "burst"
      ]
    ],
    "about": {
      "portrait": "img/eric-portrait.jpg",
      "portraitAlt": "Eric Mosheim in the workshop",
      "statement": "Eric Mosheim is a designer and fabricator whose work explores the relationships between people, objects, and the worlds they inhabit.",
      "bio": "He thinks of an object as the tip of an iceberg. Beneath it lie the circumstances of its making, its conception, and the life of its maker. He approaches making as a means of learning and design as a form of unspoken dialogue.",
      "specs": [
        [
          "Practice",
          "Designer and fabricator, New York City"
        ],
        [
          "Education",
          "BFA Product Design, 2024, Parsons School of Design"
        ]
      ],
      "exhibitions": [
        {
          "year": "2026",
          "title": "Horse Show",
          "place": "Joint NYC, New York",
          "note": "",
          "project": "horse-altar"
        },
        {
          "year": "2026",
          "title": "4th Annual Garage Sale of Upscale Garbage",
          "place": "Brooklyn",
          "note": "",
          "project": ""
        },
        {
          "year": "2026",
          "title": "Apparatus",
          "place": "Morto Vivo, Portugal",
          "note": "",
          "project": ""
        },
        {
          "year": "2026",
          "title": "For the Time Being",
          "place": "Royal Beef Gallery, Brooklyn",
          "note": "",
          "project": ""
        },
        {
          "year": "2025",
          "title": "Exquisite Corpse",
          "place": "Fredericks & Mae, New York",
          "note": "Co-curator and participant",
          "project": "exquisite-corpse"
        },
        {
          "year": "2024",
          "title": "Continuum",
          "place": "Parsons School of Design, New York",
          "note": "Class of 2024 Capstone Exhibition",
          "project": ""
        },
        {
          "year": "2024",
          "title": "The New Antique Sale",
          "place": "Hal Bromm, New York",
          "note": "",
          "project": "birch-table"
        }
      ]
    }
  },
  "items": [
    {
      "slug": "horse-altar",
      "title": "Horse Altar",
      "date": "2026-12",
      "season": "Winter 2026",
      "text": [
        "An altar defined as an index.",
        "Inspired by conversations I’d had about how many bands have “horse” in their name, I made this cabinet as a small index of the horse’s presence in culture. The hand-carved frame and hammered brass knob allude to the rustic aesthetic I associate with horses. Drawing from my screen printing practice, I experimented with carving a halftone portrait into the door. Inside are CDs with band names or album titles referencing horses, a horseshoe I found hiking with my family, a knight from a chess set, a wind-up toy horse, and a bundle of hay."
      ],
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
      "opening": true,
      "images": [
        {
          "src": "img/horse-altar-1.jpg",
          "caption": "",
          "alt": "Closed cabinet with carved horse portrait and scalloped frame"
        },
        {
          "src": "img/horse-altar-2.jpg",
          "caption": "",
          "alt": "Hammered brass knob and carved halftone detail"
        },
        {
          "src": "img/horse-altar-3.jpg",
          "caption": "",
          "alt": "Open cabinet with horseshoe, CDs and collected objects"
        },
        {
          "src": "img/horse-altar-4.jpg",
          "caption": "The altar in Joint NYC.",
          "alt": "Horse Altar installed at Joint NYC"
        }
      ],
      "plan": {
        "lead": "img/horse-altar-1.jpg",
        "side": "right",
        "rows": [
          [
            "img/horse-altar-3.jpg",
            [
              "img/horse-altar-2.jpg",
              "img/horse-altar-4.jpg"
            ]
          ]
        ]
      },
      "card": {
        "src": "img/horse-altar-1.jpg",
        "shape": 0.8
      },
      "hover": "img/horse-altar-2.jpg"
    },
    {
      "slug": "fossil-mount",
      "title": "Fossil Mount",
      "date": "2026-05",
      "season": "2026",
      "text": [
        "A mount for a piece of fossilized coral I found on the beach at Sandy Hook in northern New Jersey. Interested in museum mountmaking techniques, I shaped two wire arms to hold the coral in front of a diffused light. With the light off, the fossil is on display. With the light on, its internal structure is revealed."
      ],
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
      "images": [
        {
          "src": "img/coral-fossil-light-1.jpg",
          "caption": "",
          "alt": "Backlit coral casting a halo on the wall"
        },
        {
          "src": "img/coral-fossil-light-2.jpg",
          "caption": "",
          "alt": "Unlit coral on its square mount"
        },
        {
          "src": "img/coral-fossil-light-4.jpg",
          "caption": "",
          "alt": "Side view of the mounting arms, unlit"
        },
        {
          "src": "img/coral-fossil-light-3.jpg",
          "caption": "",
          "alt": "The illuminated coral seen from an angle"
        }
      ],
      "plan": {
        "lead": "img/coral-fossil-light-2.jpg",
        "side": "left",
        "rows": [
          [
            "img/coral-fossil-light-4.jpg",
            "img/coral-fossil-light-3.jpg"
          ]
        ],
        "lit": "img/coral-fossil-light-1.jpg"
      },
      "card": {
        "src": "img/coral-fossil-light-1.jpg",
        "shape": 1.5
      }
    },
    {
      "slug": "exquisite-corpse",
      "title": "Exquisite Corpse",
      "date": "2025-06",
      "season": "Summer 2025",
      "text": [
        "Exquisite Corpse was a furniture experiment and exhibition I curated with Max Hurley. In the Surrealist drawing game of the same name, participants take turns drawing parts of a figure, folding the paper to conceal their contributions from one another. Only when the paper is unfolded at the end do the participants see the figure they’ve drawn together. Adapting the game to furniture, we invited 39 artists, designers, and makers working in New York City, at different stages of their careers, to each make a single stool leg. The only requirement was that it be 15 inches tall.",
        "We chose a three-legged stool for the simple reason that three points of contact allow a stool to always sit without rocking. We made the seats, then grouped the legs in the order they arrived, preserving the element of surprise even for ourselves. Together, the 13 stools form a collective portrait of a small part of New York’s design community."
      ],
      "specs": [],
      "images": [
        {
          "src": "img/ec/h00.webp",
          "caption": "",
          "alt": "The assembled stools"
        },
        {
          "src": "img/ec/h01.webp",
          "caption": "",
          "alt": "The stools viewed from above"
        },
        {
          "src": "img/ec/h02.webp",
          "caption": "",
          "alt": "Low view between the stools"
        },
        {
          "src": "img/ec/h03.webp",
          "caption": "",
          "alt": "Close view of a sculpted leg"
        }
      ],
      "card": {
        "src": "img/ec/h00.webp",
        "shape": 1.12,
        "position": "50% 62%"
      },
      "page": "stools",
      "share": "img/exquisite-corpse-1.jpg",
      "event": {
        "title": "Opening, June 14",
        "specs": [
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
        "images": [
          {
            "src": "img/ec/O04.webp",
            "alt": "Exquisite Corpse lettering on the gallery window"
          },
          {
            "src": "img/ec/O01.webp",
            "alt": "Looking through the gallery windows"
          },
          {
            "src": "img/ec/O02.webp",
            "alt": "Visitors at the opening"
          },
          {
            "src": "img/ec/O00.webp",
            "alt": "Visitors gathered around the stools"
          },
          {
            "src": "img/ec/O03.webp",
            "alt": "Crowd outside the gallery"
          }
        ]
      },
      "making": {
        "title": "Individual legs",
        "text": [
          "My leg was inspired by the way sun shines through a dust collector's hose. The light activates when sat on. It stands alongside Alexis and Ginger’s and Zane Keating-Bell’s legs."
        ],
        "specs": [
          [
            "Materials",
            "Dust Hose, Acrylic, Silicone, LEDs"
          ]
        ]
      },
      "lit": {
        "src": "img/exquisite-corpse-5.jpg",
        "alt": "Eric Mosheim’s leg lit up while someone sits on the stool"
      },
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
      "opening": false
    },
    {
      "slug": "tool-shelf",
      "title": "Tool Shelf",
      "date": "2024-05",
      "season": "Spring 2024",
      "text": [
        "Over the course of my thesis, [History as Mentor](#history-as-mentor), I came to understand reading as a means of making, and making as a means of learning. As I approached graduation, I wanted to make myself a space to continue both. On the Tool Shelf, books hang as tools usually do, and tools sit on the shelf like books.",
        "Inspired in part by the knotted walnut I used in [Harmony](#history-as-mentor#harmony), I made the shelves from insect-riddled walnut from a tree that fell on Tyler Kelley’s property in West Virginia. The joinery borrows from the adaptation of the tusk tenon in wood and metal I developed in [Simple](#history-as-mentor#simple). The top drawer, made of the same pine I used in [Universal](#history-as-mentor#universal), acts as the brain of the Tool Shelf. It holds an archive of my filled sketchbooks and notebooks. Above it, a writing surface for my next one."
      ],
      "specs": [
        [
          "Materials",
          "Pine, Walnut, Steel"
        ]
      ],
      "images": [
        {
          "src": "img/tool-shelf-1.jpg",
          "caption": "",
          "alt": "Tool Shelf with books suspended under the shelves"
        },
        {
          "src": "img/tool-shelf-2.jpg",
          "caption": "",
          "alt": "A hand reaching toward a hanging book"
        },
        {
          "src": "img/tool-shelf-3.jpg",
          "caption": "",
          "alt": "Grasping a book beneath the shelf"
        },
        {
          "src": "img/tool-shelf-4.jpg",
          "caption": "",
          "alt": "Lifting the book from its hook"
        }
      ],
      "plan": {
        "lead": "img/tool-shelf-1.jpg",
        "side": "right",
        "rows": [
          [
            "img/tool-shelf-2.jpg",
            "img/tool-shelf-3.jpg",
            "img/tool-shelf-4.jpg"
          ]
        ]
      },
      "card": {
        "src": "img/tool-shelf-1.jpg",
        "shape": 0.7147
      }
    },
    {
      "slug": "history-as-mentor",
      "title": "History as Mentor",
      "date": "2024-05",
      "season": "Spring 2024",
      "text": [
        "I understand a mentor to be someone who teaches that which can only be discovered.",
        "For my thesis at Parsons, I wanted to bring a more academic approach to what had largely been an intuitive design process. Interested in how the people whose work inspired me came to think the way they did, I developed a curriculum in which historical figures could act as mentors through the study of their lives and work."
      ],
      "specs": [],
      "images": [
        {
          "src": "img/thesis-acetate.jpg",
          "caption": "",
          "alt": "Hands arranging transparent colored shapes on a light table"
        }
      ],
      "card": {
        "src": "img/thesis-acetate.jpg",
        "shape": 0.86
      },
      "page": "studies",
      "method": {
        "title": "Method",
        "text": [
          "I began by collecting objects that had caught my attention or inspired me throughout my time at Parsons. I thought of each as the tip of an iceberg, beneath it the circumstances in which it was made, the process by which it was made, and the life of its maker. I read about the lives of the people behind these objects, trying to boil down my understanding of each individual's philosophy into a single word. I then meditated on these words, using them as starting points for a series of study objects. Sometimes this meant adapting an idea to a contemporary context. Other times, it meant interpreting it personally or using it as a prompt for improvisation in the shops. Together, these studies formed a kind of cabinet of curiosities, a collection of thoughts from which I designed the [Tool Shelf](#tool-shelf).",
          "I aimed to formalize this process into a curriculum others could use, giving them a sense of direction while leaving the discoveries to them. The curriculum begins with an object you intend to make and ends with one informed by what you find along the way."
        ]
      },
      "studies": [
        {
          "title": "Simple",
          "cut": "img/thesis-cut-simple.webp",
          "text": [
            "“Do all your work as though you had a thousand years to live, and as you would if you knew you must die tomorrow.” — Mother Ann Lee",
            "I was drawn to the Shakers' spiritual devotion to making, and their objection to ornament as something unnecessary. Thinking about simplicity in my own practice, I began to question what was unnecessary there too. I was often combining wood and metal at the time, and I wondered whether there was a more natural way to join them, without fasteners or adhesives. I adapted a traditional woodworking joint, the tusk tenon, to hold the two together."
          ],
          "images": [
            "img/thesis-simple-1.jpg",
            "img/thesis-simple-2.jpg"
          ]
        },
        {
          "title": "Individual",
          "cut": "img/thesis-cut-individual.webp",
          "text": [
            "I was drawn to the individuality of Charles Rohlfs’ furniture, both in its form and in the presence of its maker. Interested in how I might physically imbue an object with something of myself, I hammered a piece of steel by hand. I then polished it, giving each hammer mark a place in the finished surface."
          ],
          "images": [
            "img/thesis-individual-1.jpg"
          ]
        },
        {
          "title": "Universal",
          "cut": "img/thesis-cut-universal.webp",
          "text": [
            "I was first drawn to Gerrit Rietveld’s Crate Chair and the instructions he provided for making it yourself. In reading about Rietveld and De Stijl, I became interested in the pursuit of a universal truth, the idea of designing ‘the’ chair. I came to understand universality as the ability to accommodate individuality. This study pairs readily available pine with a steel clamp that allows its height to be adjusted."
          ],
          "images": [
            "img/thesis-universal-1.jpg",
            "img/thesis-universal-2.jpg"
          ]
        },
        {
          "title": "Organic",
          "cut": "img/thesis-cut-organic.webp",
          "text": [
            "I was introduced to Alvar Aalto’s work after making my [Burst Lamp](#burst), through a shared interest in bent lamination. In reading about Alvar and his wife and collaborator, Aino Aalto, I became interested in the organic qualities of their work. I explored the organic through both form and process, allowing the dish to take shape intuitively as I hammered it. To give movement to an already undulating surface, I mounted it on a ball joint of my own making."
          ],
          "images": [
            "img/thesis-organic-1.jpg",
            "img/thesis-organic-2.jpg"
          ]
        },
        {
          "title": "Harmony",
          "cut": "img/thesis-cut-harmony.webp",
          "text": [
            "Reading about Isamu Noguchi’s life and his friendship with Buckminster Fuller, I became interested in Noguchi’s ability to find harmony in his surroundings, wherever he found himself. I made a percussion instrument pairing a hammered dish with a geometric counterpart, a nod to Fuller’s geodesic domes. The walnut I found on my way to school happened to have a knot whose opening accommodated the brass rod."
          ],
          "images": [
            "img/thesis-harmony-1.jpg"
          ]
        }
      ],
      "opening": true
    },
    {
      "slug": "ash-light",
      "title": "Ash Light",
      "date": "2024-03",
      "season": "Spring 2024",
      "text": [
        "Tyler Kelley, who I often worked alongside in the woodshop, takes fallen trees from his property in West Virginia to a local Amish mill and brings the lumber back to New York. Much of the ash is too riddled with insect holes for his liking. I took a particular liking to a discarded block of it. The shade is made of strips planed thin enough to diffuse light through the wood, while hard light passes through the insect holes."
      ],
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
      "images": [
        {
          "src": "img/ash-light-1.jpg",
          "caption": "",
          "alt": "Illuminated shade of narrow ash strips"
        },
        {
          "src": "img/ash-light-2.jpg",
          "caption": "",
          "alt": "Light between the lower ends of the strips"
        },
        {
          "src": "img/ash-light-3.jpg",
          "caption": "",
          "alt": "Points of light through insect holes"
        },
        {
          "src": "img/ash-light-4.jpg",
          "caption": "",
          "alt": "Unlit ash shade and base"
        }
      ],
      "plan": {
        "lead": "img/ash-light-1.jpg",
        "side": "left",
        "rows": [
          [
            "img/ash-light-2.jpg",
            "img/ash-light-3.jpg",
            "img/ash-light-4.jpg"
          ]
        ]
      },
      "card": {
        "src": "img/ash-light-1.jpg",
        "shape": 0.75,
        "position": "50% 0"
      }
    },
    {
      "slug": "ark",
      "title": "Ark",
      "date": "2023-10",
      "season": "Fall 2023",
      "text": [
        "A dream cap, a talisman, a vestment, and an ark to carry them. Made for Robert Kirkbride’s Poetics of Design course at Parsons, each object was an opportunity to explore my understanding of design as an unspoken dialogue between the maker, the user, and the object itself. The dream cap allows me to alternate between looking closely and seeing the bigger picture. The talisman, carved from a pear tree branch and inlaid with brass, is an object for thinking through touch. The vestment is a screen-printed translation of William Wordsworth’s “My Heart Leaps Up,” made to aid in its recitation. In the ark, the metal cap rests in wood, the wooden talisman rests in metal, and the vestment serves as a veil for both. The process informed my manifesto, [Design as Unspoken Dialogue](design-as-unspoken-dialogue.pdf)."
      ],
      "specs": [],
      "images": [
        {
          "src": "img/ark-1.jpg",
          "caption": "",
          "alt": "The ark covered by the vestment"
        },
        {
          "src": "img/ark-2.jpg",
          "caption": "Dream cap, talisman and vestment",
          "alt": "The three objects laid out together"
        },
        {
          "src": "img/ark-3.jpg",
          "caption": "Dream cap",
          "alt": "Looking through the dream cap"
        },
        {
          "src": "img/ark-4.jpg",
          "caption": "Talisman",
          "alt": "Pear wood talisman"
        },
        {
          "src": "img/ark-5.jpg",
          "caption": "Vestment",
          "alt": "Screen-printed vestment"
        }
      ],
      "plan": {
        "lead": "img/ark-1.jpg",
        "side": "right",
        "rows": [
          [
            "img/ark-3.jpg",
            "img/ark-4.jpg",
            "img/ark-5.jpg"
          ]
        ],
        "beside": "img/ark-2.jpg"
      },
      "card": {
        "src": "img/ark-2.jpg",
        "shape": 1.3333,
        "phone": "img/ark-pdf.jpg"
      },
      "hover": "img/ark-pdf.jpg",
      "book": {
        "file": "design-as-unspoken-dialogue.pdf",
        "label": "Design as Unspoken Dialogue (PDF)",
        "pages": [
          "img/ark-book-1.jpg",
          "img/ark-book-2.jpg",
          "img/ark-book-3.jpg",
          "img/ark-book-4.jpg",
          "img/ark-book-5.jpg",
          "img/ark-book-6.jpg",
          "img/ark-book-7.jpg",
          "img/ark-book-8.jpg"
        ]
      }
    },
    {
      "slug": "rocking-stool",
      "title": "Rocking Stool",
      "date": "2023-04",
      "season": "Spring 2023",
      "text": [
        "I wanted to see how much of a stool’s structure I could make from steam-bent wood. The curves lent themselves to a rocking stool, its geometry largely determined by the need for rigidity. I became interested in the idea that, in temporarily reanimating the wood, I had given movement to the otherwise fairly static act of sitting."
      ],
      "specs": [
        [
          "Materials",
          "Red Oak, Walnut"
        ]
      ],
      "images": [
        {
          "src": "img/rocking-stool-1.jpg",
          "caption": "",
          "alt": "Side view of the curved oak rockers and seat"
        },
        {
          "src": "img/rocking-stool-2.jpg",
          "caption": "",
          "alt": "Bent oak members meeting beneath the seat"
        },
        {
          "src": "img/rocking-stool-3.jpg",
          "caption": "",
          "alt": "A seated person balancing on the rockers"
        },
        {
          "src": "img/rocking-stool-4.jpg",
          "caption": "",
          "alt": "The stool tilting under a shift in weight"
        },
        {
          "src": "img/rocking-stool-5.mp4",
          "caption": "",
          "alt": "The stool rocking"
        }
      ],
      "plan": {
        "lead": "img/rocking-stool-1.jpg",
        "side": "left",
        "rows": [
          [
            "img/rocking-stool-3.jpg",
            "img/rocking-stool-4.jpg"
          ],
          [
            "img/rocking-stool-5.mp4",
            "img/rocking-stool-2.jpg"
          ]
        ]
      },
      "card": {
        "src": "img/rocking-stool-1.jpg",
        "shape": 0.8
      }
    },
    {
      "slug": "birch-table",
      "title": "Birch Table",
      "date": "2023-03",
      "season": "Spring 2023",
      "text": [
        "Growing up on the West Coast, I rarely encountered birch trees. I was particularly interested in a set of birch logs Emma-Cecelia Moran brought me from her home in Minnesota. Familiar with the use of steel to lend rigidity to wood, as in the truss rod of a guitar neck, I ran a steel rod the length of each log, giving the table its structure and letting the legs remain logs."
      ],
      "specs": [
        [
          "Materials",
          "Maple, Steel Rod, Birch Logs"
        ]
      ],
      "images": [
        {
          "src": "img/birch-table-1.jpg",
          "caption": "",
          "alt": "Maple tabletop above three birch logs"
        },
        {
          "src": "img/birch-table-3.jpg",
          "caption": "",
          "alt": "A person lifting the table"
        },
        {
          "src": "img/birch-table-2.jpg",
          "caption": "",
          "alt": "Steel bracing between the birch legs"
        }
      ],
      "plan": {
        "lead": "img/birch-table-1.jpg",
        "side": "right",
        "rows": [
          [
            "img/birch-table-2.jpg",
            "img/birch-table-3.jpg"
          ]
        ]
      },
      "card": {
        "src": "img/birch-table-1.jpg",
        "shape": 0.8
      },
      "hover": "img/birch-table-3.jpg"
    },
    {
      "slug": "vessel-chair",
      "title": "Vessel Chair",
      "date": "2022-11",
      "season": "2022",
      "text": [
        "In response to a prompt by Allan Wexler to design a vessel to transport water from one point to another, I chose the second point to be my mouth. I became interested in what other purposes the structure of a chair might serve. The hollow space within its structure becomes useful, and the act of sitting becomes connected to another everyday bodily need. Made of food-safe PVC, the chair holds a day’s worth of drinking water. An internal straw reaches the bottom of each of its four legs, and walnut is used wherever the body meets the chair."
      ],
      "specs": [
        [
          "Materials",
          "PVC, Walnut, Internal Straw Apparatus"
        ]
      ],
      "images": [
        {
          "src": "img/vessel-chair-1.jpg",
          "caption": "",
          "alt": "Chair with a drinking tube above the back"
        },
        {
          "src": "img/vessel-chair-2.jpg",
          "caption": "",
          "alt": "Seated figure reaching for the tube"
        },
        {
          "src": "img/vessel-chair-3.jpg",
          "caption": "",
          "alt": "Side view of a person sitting in the chair"
        }
      ],
      "plan": {
        "lead": "img/vessel-chair-1.jpg",
        "side": "left",
        "rows": [
          [
            "img/vessel-chair-3.jpg",
            "img/vessel-chair-2.jpg"
          ]
        ]
      },
      "card": {
        "src": "img/vessel-chair-1.jpg",
        "shape": 1.25
      },
      "hover": "img/vessel-chair-2.jpg"
    },
    {
      "slug": "burst",
      "title": "Burst",
      "date": "2022-05",
      "season": "2022",
      "text": [
        "I was drawn to the atmosphere of Gakuryū Ishii’s 1982 film Burst City, particularly the way hard light appeared through dust and steam. Through a series of cardboard models, I explored how I might achieve a sense of diffusion while retaining the qualities of hard light. Using just two bending molds, I laminated strips of poplar into curves that obscure the bulb from view while allowing uninterrupted shafts of light to escape."
      ],
      "specs": [
        [
          "Materials",
          "Poplar, Hardware"
        ]
      ],
      "images": [
        {
          "src": "img/burst-2.jpg",
          "caption": "",
          "alt": "Light radiating across two walls"
        },
        {
          "src": "img/burst-1.jpg",
          "caption": "",
          "alt": "Bent poplar strips casting shafts of light"
        },
        {
          "src": "img/burst-4.jpg",
          "caption": "Cardboard prototype",
          "alt": "Cardboard shade prototype"
        },
        {
          "src": "img/burst-5.jpg",
          "caption": "Burst City",
          "alt": "Still from Burst City"
        }
      ],
      "plan": {
        "lead": "img/burst-2.jpg",
        "side": "right",
        "rows": [
          [
            "img/burst-1.jpg",
            "img/burst-4.jpg"
          ]
        ],
        "aside": "img/burst-5.jpg"
      },
      "card": {
        "src": "img/burst-2.jpg",
        "shape": 0.6663
      },
      "hover": "img/burst-1.jpg"
    }
  ]
};
