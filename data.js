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
    "about": "Eric Mosheim is a designer and maker in Brooklyn.",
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
        "For my thesis I explored how historical influence shapes the design process. Every idea grows from seeds planted by experience, all part of one long human dialogue. I define a mentor as someone who teaches what can only be discovered. I built a method for using history as a mentor, through individual people, to make personal discoveries."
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
            "I began with objects that had influenced me during my time at Parsons. I see an object as the tip of an iceberg, with the making, the concept, and the person’s life beneath it. For each one, I traced the work back to the person who made it and read about their life. From that reading I chose one idea that stood out, and made a study object to explore it. Together the studies are a kind of cabinet of curiosities, ideas to be turned into something useful later.",
            "I combined what I learned into a finished piece, the [Tool Shelf](#tool-shelf), then reread everything to begin again. The method is free, and anyone can use it, whatever their technical ability or background."
          ]
        },
        {
          "type": "text",
          "head": "Simple",
          "cut": "img/thesis-cut-simple.webp",
          "label": " ",
          "paras": [
            "The Shakers treated material with gratitude and made things without excess. Reading Mother Ann Lee, I was surprised by how closely that matched what I think is needed now. This study joins wood and metal without adhesives or fasteners."
          ],
          "stage": {
            "layout": "row",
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
            "Charles Rohlfs made his furniture by hand and wanted that to show. In reading about him, I found the work was really about the individual behind it. This piece of steel is hammered by hand, then polished so that each strike stands out."
          ],
          "stage": {
            "src": "img/thesis-individual-1.jpg",
            "zoom": true
          }
        },
        {
          "type": "text",
          "head": "Universal",
          "cut": "img/thesis-cut-universal.webp",
          "paras": [
            "Gerrit Rietveld and De Stijl reduced design to its essentials in search of an object for everyone. I think that for something to be universal today, it has to adapt. This study pairs raw wood with a steel clamp that adjusts to fit it."
          ],
          "stage": {"layout": "row", "images": [{"src": "img/thesis-universal-1.jpg"}, {"src": "img/thesis-universal-2.jpg"}], "zoom": true}
        },
        {
          "type": "text",
          "head": "Organic",
          "cut": "img/thesis-cut-organic.webp",
          "paras": [
            "I knew Alvar Aalto’s work from learning to steam bend wood. Reading about him and Aino Aalto, I came to understand their pull toward the organic. This study plays with organic form and movement."
          ],
          "stage": {
            "layout": "row",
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
            "Isamu Noguchi lived between cultures, and his work moves the same way between art, design and landscape. Reading about his upbringing and his parents helped me understand where that came from. This study joins separate parts into one instrument, played with a pair of mallets."
          ],
          "stage": {
            "src": "img/thesis-harmony-1.jpg",
            "zoom": true
          }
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
        "The Tool Shelf was the product of exploration through my thesis method, [History as Mentor](#history-as-mentor). Books hang the way tools do, and tools sit on the shelf the way books do.",
        "The flip reflects what the process taught me: to learn through experimenting and play with my hands the way literature teaches, and to use reading as a method of making. A book is a tool just as much as a tool is a method of learning.",
        "The shelves are buggy walnut from a tree that fell on Tyler Kelley’s property in West Virginia."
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
        ["Materials", "Iroko, Walnut, Brass, Hardware, Found Objects"],
        ["Exhibited", "Horse show, Joint NYC, December 12, 2026"],
        ["Dimensions", "20 x 17 x 9 in"]
      ],
      "text": [
        "A small altar to horses, kept inside a wall cabinet. Behind the portrait carved into the door are a horseshoe found on a family hike, some hay, a knight from a chess set, a wind-up toy horse, and a stack of CDs by bands and albums with horses in their names or titles."
      ],
      "images": [
        {"src": "img/horse-altar-1.jpg", "cap": ""},
        {"src": "img/horse-altar-2.jpg", "cap": ""},
        {"src": "img/horse-altar-3.jpg", "cap": "", "zoom": true},
        {"src": "img/horse-altar-4.jpg", "cap": "The altar in Joint NYC."}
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
      "layout": "gallery",
      "section": "lighting",
      "title": "Fossil Mount",
      "subtitle": "",
      "date": "2026-05",
      "season": "2026",
      "specs": [
        ["Materials", "Coral Fossil, Aluminum, Diffusion Paper, Hardware"],
        ["Dimensions", "5 x 5 x 4 in"]
      ],
      "text": [
        "Fossil coral piece found on a beach in North Jersey. Inspired by museum artifact mounting techniques, the coral is held by two small arms with a light behind it. Turned off, the coral is on display, but when turned on, its crazy internal structure is highlighted."
      ],
      "images": [
        {"src": "img/coral-fossil-light-4.jpg", "cap": ""},
        {"src": "img/coral-fossil-light-2.jpg", "cap": ""},
        {"src": "img/coral-fossil-light-1.jpg", "cap": ""},
        {"src": "img/coral-fossil-light-3.jpg", "cap": ""}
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
      "date": "2025-09",
      "season": "2025",
      "specs": [
        ["Materials", "Ash, Paper, Hardware"],
        ["Dimensions", "14 x 4 x 4 in"]
      ],
      "text": ["Insects had riddled this ash with small holes. The tree fell on a friend’s property in West Virginia and was milled by a local Amish man. Instead of cutting the holes out, I kept the panels thin enough for light to pass through, so the lamp shows what lived in the tree. I see the holes as evidence of life, not damage, and the light as a way of celebrating them."],
      "images": [
        {"src": "img/ash-light-1.jpg", "cap": ""},
        {"src": "img/ash-light-2.jpg", "cap": ""},
        {"src": "img/ash-light-3.jpg", "cap": ""},
        {"src": "img/ash-light-4.jpg", "cap": ""}
      ],
      "heroPos": "50% 0%",
      "placeholders": 0,
      "caps": {},
      "flow": [
        {"type": "title", "stage": {"src": "img/ash-light-1.jpg"}},
        {"type": "text"},
        {"type": "specs"},
        {"type": "img", "src": "img/ash-light-2.jpg"},
        {"type": "img", "src": "img/ash-light-3.jpg"},
        {"type": "img", "src": "img/ash-light-4.jpg"}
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
        ["Designers", "Christian Borger, Luke Malaney, Kira Wilson, Sam Stewart, Andres Tawil, Gregory Beson, James Bouche, Jisu Jung, Jessica Song, Elana Kates, Madeleine Young, Hannah Bigeleisen, Steven Bukowski, Thomas Yang, Mitchell Hiers, Brian Broker, Nat Hilton, Jade Freed, Max Giesecke, Michael Leach, Basia Pruszyńska, Outgoing HQ, Webb Hunt, Weston Rivell, Elise Malterre, Sophie Colle, Brian Welch, Liam Mahoney, Matt Riley, John Grund, Nifemi Ogunro, Cultivation Objects, Max Hurley, Zane Keating-Bell, Eric Mosheim, Alexis and Ginger, Kylie Mitchell, Molly Martin, Christie Keshet"]
      ],
      "text": [
        "A furniture experiment I curated with Max Hurley, based on the surrealist game of the same name, in which each player adds to a figure without seeing the rest. We invited 39 designers, from established names to emerging makers, to each design and build a single stool leg. The only rule was that it be 15 inches tall.",
        "We made the seats. The legs were grouped in threes in the order they arrived, making 13 stools, and no one knew what their leg would stand beside. The show is a record of the voices in New York’s art and design scene, and of what happens when unlikely pieces come together."
      ],
      "images": [
        {"src": "img/exquisite-corpse-1.jpg", "cap": ""}
      ],
      "placeholders": 0,
      "caps": {},
      "flow": [
        {"type": "title", "stage": {"src": "img/exquisite-corpse-1.jpg", "zoom": false}},
        {"type": "text"},
        {"type": "text", "paras": [], "rows": [["Exhibited at", "Fredericks and Mae, 6 Allen St, from June 14 to July 12, 2025"]]},
        {"type": "img", "src": "img/exquisite-corpse-2.jpg"},
        {"type": "specs"},
        {"type": "img", "src": "img/exquisite-corpse-vinyl.jpg", "label": "Opening, June 14", "stage": {"layout": "col", "images": [{"src": "img/exquisite-corpse-opening-1.jpg"}, {"src": "img/exquisite-corpse-opening-2.jpg"}, {"src": "img/exquisite-corpse-opening-4.jpg"}]}},
        {"type": "text", "label": " ", "paras": ["My leg was inspired by the way sunshine can illuminate a dust collector’s hose. The light activates when sat on. It stands alongside Alexis and Ginger’s and Zane Keating-Bell’s legs."], "stage": {"layout": "row", "images": [{"src": "img/exquisite-corpse-4.jpg"}, {"src": "img/exquisite-corpse-5.jpg", "cap": "Lights up when sat"}], "zoom": false, "vcenter": true}, "rows": [["Materials", "Dust Hose, Acrylic, Silicone, LEDs"]]}
      ]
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
        "The idea for this table came from hardware like the truss rod in a guitar neck, a length of steel set inside the wood to add rigidity to a material that is always moving. Working with birch logs as they were, I used a steel rod through each leg to give the table its structure and let the legs remain logs.",
        "The logs were a gift from Emma-Cecelia Moran, who brought them from her home in Minnesota. The form comes from Shaker furniture."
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
      "text": ["Poetics of Design was a class about crafting and understanding, taking “poetics” from its Greek root poiein, to make. We were given three prompts, each initially with only a one-week deadline: a thinking cap, a talisman, and a vestment, with an ark to hold them all. Each prompt came with its own readings and discussions, but mostly I made what I intuitively gathered from those simple terms. The result is a highly individual set of artifacts for retrospection. For the final paper, I used what I discovered in the process to write a manifesto, “[Design as Unspoken Dialogue](design-as-unspoken-dialogue.pdf),” outlining my poetics of design."],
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
      "text": ["This project began with a curiosity about steam bending. I focused on what makes steam bending unique and the constraints it imposes. That focus on process turned into an exploration of animacy: steaming frees movement in wood, and I wanted to know what that freedom could mean for people and the spaces they live in. This stool is a prototype of freeing your sitting environment."],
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
      "layout": "gallery",
      "section": "furniture",
      "title": "Vessel Chair",
      "subtitle": "",
      "date": "2022-11",
      "season": "2022",
      "specs": [
        ["Materials", "PVC, Walnut, Internal Straw Apparatus"]
      ],
      "text": ["The vessel chair started from a simple idea: a mechanism for carrying water from its source to your mouth. I thought about hydration as essential nourishment, integration, and a sense of home, and the design of the chair came out of that. It holds the recommended amount of water one should drink in a day."],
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
        "Burst started with a film. Gakuryū Ishii’s 1982 Burst City is a punk dystopia of smoke, dust, and shafts of hard light cutting through industrial space. I collected stills and reference images from it, along with dust storms, steam, and rock formations, and tried to name what made that light feel the way it does.",
        "I then moved from images to physical experiments. Paper models and cardboard prototypes let me test how slatted forms throw light, which cuts and curves made the strongest rays, and how a bulb behaves inside each shape. I kept the experiments that worked and pushed them further, scaling the form up until the light washed the whole room. The final lamp is built in poplar and fills a room with hard light."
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
