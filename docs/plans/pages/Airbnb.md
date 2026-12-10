---
kind: page
site: Airbnb
revision: 13
status: approved
source_ref: my-docs/specs/plan.md; my-website/figma/Home.png (node 3311:2771)
facts_complete: true
open_questions: 0
---

# Home page assembly plan

## page-spec

```page-spec
{
  "title": "Airbnb",
  "locale": "en",
  "catalog": {
    "Text": {
      "codeHash": "6a4988876058e71f062874b336212e9d0be9833fcec2949a77409f5818013fd7",
      "cssHash": "e8343e80da969f228b08b14e5e6fc46959f2b79633b6e5c7101c7721a38e5f6d",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Button": {
      "codeHash": "d874bed12ddf7b6c094ad2df4a9e3ec1dcfacf00979e4dbec49683d3d5bbba94",
      "cssHash": "7643e247fe47997800a7a50a1bb048af9118426df5a9196e683d556a82c7e7e8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "IconButton": {
      "codeHash": "74a18609328cc083136d57b58a26fec89587b54e70de3fad5944bcb6487a9068",
      "cssHash": "a27e8a6f1ab6702d959f2edc200e965706d18d29a474486e29f47995835e56c8",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Icon": {
      "codeHash": "b1dea3d1ba435fed9971acfdfcfabc13406de26beaf0b48f038178cceeb3a525",
      "cssHash": "90618475f26ad96e8828c508cc9ea804b463da82c89814896a777d24834fe580",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Link": {
      "codeHash": "e1c3db487c4a23dcfcf2a2d2c244930f17f4f14e840a95ab534872f5571ccaaa",
      "cssHash": "4696d90b259b2d63ae0c8bd4e28616b2b6f207df426ad0aea042fd265dc0d12f",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Card": {
      "codeHash": "dac2d95244c33561875c4c36ea65386d45999c9cdf73622d1b26b346cea29242",
      "cssHash": "672b6c71d3bd574fb15ac12a163e35da8ce0adf1bd7aa313f1558ccd2d5c19fb",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Badge": {
      "codeHash": "bd4b1f60d93a1493a1e93452adce5d856eb57eb30a10759a5b7e71fc2bff6dd2",
      "cssHash": "0a37288200cbb51f69f1b15709d6a9dd9c010208494a2c701c87f682786837e4",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Search": {
      "codeHash": "3585ebc4d94cf7b76f9482c4572b3b841e078b7f97db9d48947d18b17240eb39",
      "cssHash": "5310513f302f1713ef92aef04c8ca68982d09bd07d96bf9a38725cf8ec05da77",
      "dependencyHash": "0778067baa81a2b6b636b15bcb6f7db028bd535a783ef1ededc6fbf5c9485e3a",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Tabs": {
      "codeHash": "17af55844dab84a292b5a4b3ea3587668bca8655d20a3e1cb3856d96a4963ba4",
      "cssHash": "0a09328c73b881c3275b61a03e9b0608101c65241adda164c5ffa3901f110398",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Notification": {
      "codeHash": "607644b9d1d8046a98bd09bbd1c84fc499a8c8519470466b7c6758b6bab07c81",
      "cssHash": "233165b0121b7565ac55180ff6f1b30207a97b75fd12d422f158ff9c34c480ff",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "Dropdown": {
      "codeHash": "a1fe73fe17ac429245a5e9c42cae86c24415f5d532e42ca9827ba39772dcbaad",
      "cssHash": "02a67f3d2fa085685d21510a8cd90adb7403fc83d33d42cd1a8605b4fdaba629",
      "dependencyHash": "dcda0b203f9ec5f15cd91deb26aba4eb696a7919d711208c24901dd43cf83894",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "RadioButton": {
      "codeHash": "73f975b4d60810a5a6e908eacb6b9dfe14dff24c286c8e75521c2015131d3c95",
      "cssHash": "a207cf88a619e3b27e70912c2582b75ba0d159acd15b7a896046639e5d037dea",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    },
    "SearchPillBar": {
      "codeHash": "a6244bceae3bc4f3ca87b9a80e90b00a749d2d35734413ef0c066adf252eb25f",
      "cssHash": "909242a1fed9fae94d8285aceac7569cc9c264db3e09835c32e7b5911197aeff",
      "dependencyHash": "46420e41e0ef48b3a83d591c9b1237dea688ebde6250f08e1207346f503425de",
      "tokensHash": "7ab2f39edee63fb2f5235e558a43d6294e12eeb16809a5245ccf2c5218f6de51"
    }
  },
  "pages": [
    {
      "name": "Home",
      "path": "/",
      "evidence": "Figma node 3311:2771 (Home), my-website/figma/Home.png; spec my-docs/specs/plan.md Website → Home",
      "responsive": "Desktop 1440px viewport; no responsive breakpoints defined in source",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "header-logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                {
                  "id": "header-logo-img",
                  "image": "airbnb-logo",
                  "alt": "Airbnb"
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "header-become-host",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "header-globe",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Language"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "header-profile",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "User menu"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hero",
          "items": [
            {
              "id": "hero-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Find stays that feel like home — wherever the trip takes you."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-service-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "md",
                "defaultTab": "all",
                "items": [
                  {
                    "id": "all",
                    "label": "All",
                    "content": null
                  },
                  {
                    "id": "homes",
                    "label": "Homes",
                    "content": null
                  },
                  {
                    "id": "hotels",
                    "label": "Hotels",
                    "content": null
                  },
                  {
                    "id": "experiences",
                    "label": "Experiences",
                    "content": null
                  },
                  {
                    "id": "services",
                    "label": "Services",
                    "content": null
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hero-search",
              "component": "SearchPillBar",
              "props": {},
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "seoul",
          "items": [
            {
              "id": "seoul-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Seoul"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "seoul-card-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "seoul-card-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "seoul-card-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "seoul-card-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "seoul-show-more",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "tokyo",
          "items": [
            {
              "id": "tokyo-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Tokyo"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "tokyo-card-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "tokyo-card-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "tokyo-card-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "tokyo-card-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "tokyo-show-more",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "hong-kong",
          "items": [
            {
              "id": "hong-kong-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Hong Kong"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "hong-kong-card-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hong-kong-card-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hong-kong-card-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hong-kong-card-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "hong-kong-show-more",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "inspiration-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Inspiration for future getaways"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-tabs",
              "component": "Tabs",
              "props": {
                "variant": "line",
                "size": "sm",
                "defaultTab": "popular",
                "items": [
                  {
                    "id": "popular",
                    "label": "Popular",
                    "content": null
                  },
                  {
                    "id": "arts-culture",
                    "label": "Arts & Culture",
                    "content": null
                  },
                  {
                    "id": "beach",
                    "label": "Beach",
                    "content": null
                  },
                  {
                    "id": "mountains",
                    "label": "Mountains",
                    "content": null
                  },
                  {
                    "id": "outdoors",
                    "label": "Outdoors",
                    "content": null
                  },
                  {
                    "id": "things-to-do",
                    "label": "Things to do",
                    "content": null
                  },
                  {
                    "id": "trending",
                    "label": "Trending destinations",
                    "content": null
                  },
                  {
                    "id": "airbnb-friendly",
                    "label": "Airbnb-friendly apartments",
                    "content": null
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-5",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-6",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-7",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-8",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-9",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-10",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "inspiration-dest-11",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "footer-support-title",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "Support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-help",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Help Center"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-safety",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Get help with a safety issue"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-aircover",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "AirCover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-discrimination",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Anti-discrimination"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-disability",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Disability support"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-cancellation",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Cancellation options"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-support-report",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Report neighborhood concern"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-title",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "Hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-add-home",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Add your home"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-add-experience",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Add your experience"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-responsible",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Responsible hosting"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-resources",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Hosting resources"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-community",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Community forum"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-protection",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Hosting protection"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-join",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Join a free hosting class"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-find-cohost",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Find a co-host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-hosting-john",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "John Aircover"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-title",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "Airbnb"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-newsroom",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "2026 Summer Release"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-newsroom-2",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Newsroom"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-features",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Features"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-careers",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Careers"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-investors",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Investors"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-gift",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Gift cards"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-airbnb-emergency",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Airbnb.org emergency stays"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "footer-copyright",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "media": []
    },
    {
      "name": "ListingDetail",
      "path": "/listing",
      "title": "Listing Detail",
      "evidence": "Figma node 3311:3086 (Detail), my-website/figma/ListingDetail.png; spec my-docs/specs/plan.md Website > ListingDetail; spec my-docs/specs/spec.md Story 1",
      "responsive": "Desktop 1440px viewport; no responsive breakpoints defined in source",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "ld-header-logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                {
                  "id": "ld-header-logo-img",
                  "image": "airbnb-logo",
                  "alt": "Airbnb"
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-header-search",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md",
                "href": "/"
              },
              "children": [
                "Anywhere · Any week · Add guests"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-header-host",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-header-globe",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Language"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-header-menu",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Main menu"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "tag": "div",
          "items": [
            {
              "id": "ld-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Kalani's guesthouse TAHAA"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-share",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Share"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-save",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Save"
              },
              "states": [
                "default"
              ],
              "bindings": {
                "onClick": {
                  "name": "toggleSave",
                  "purpose": "Toggle heart full/empty, not saved after reload"
                }
              }
            }
          ]
        },
        {
          "id": "photos",
          "items": [
            {
              "id": "ld-photo-main",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-photo-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-photo-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-photo-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-photo-5",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-photos-btn",
              "component": "Button",
              "props": {
                "variant": "secondary",
                "size": "s"
              },
              "children": [
                "사진 모두 보기"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "summary",
          "items": [
            {
              "id": "ld-summary-type",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Entire home in Gangneung-si, South Korea"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-summary-details",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body",
                "tone": "secondary"
              },
              "children": [
                "4 guests · 2 bedrooms · 2 beds · 2 bathrooms"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "guest-favourite",
          "items": [
            {
              "id": "ld-gf-badge",
              "component": "Badge",
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Guest favourite"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-gf-text",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "One of the most loved homes on Airbnb, according to guests"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-gf-rating",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "4.98"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-gf-reviews",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "487 Reviews"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "highlights",
          "items": [
            {
              "id": "ld-hl-1",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Top 10% of homes",
                "This home is highly ranked based on ratings, reviews and reliability."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-hl-2",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Near Anmok Beach",
                "Anmok Beach is about an 8-min walk away, with the coast close by for a seaside outing."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-hl-3",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Roomy home with a full kitchen",
                "A roomy private home with a full kitchen gives your group space to cook and settle in."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-hl-4",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Guests praise the cleanliness",
                "Guests repeatedly praise the spotless rooms and thoughtful upkeep throughout the home."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-hl-5",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Hosted by 준구",
                "Superhost · 6 years hosting"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "translation-notice",
          "items": [
            {
              "id": "ld-notice",
              "component": "Notification",
              "props": {
                "tone": "info"
              },
              "children": [
                "Some info has been automatically translated."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-notice-link",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Show original"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "about",
          "items": [
            {
              "id": "ld-about-text",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "This is’ stay 2572 ‘, located on the way to Anmok Coffee Street.",
                "We will try to provide a complete ‘rest’ for our guests.",
                "Stay 2572 provides a 40-pyeong space used by the host as a private house.",
                "(This is for 4 people)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-about-more",
              "component": "Button",
              "props": {
                "variant": "secondary",
                "size": "s"
              },
              "children": [
                "Show more"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "rooms",
          "items": [
            {
              "id": "ld-rooms-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "Room"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-bedroom-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Bedroom 1",
                "1 queen bed"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-bedroom-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Bedroom 2",
                "1 queen bed"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "reservation-card",
          "items": [
            {
              "id": "ld-price-old",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body",
                "tone": "secondary"
              },
              "children": [
                "$500"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-price",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "title"
              },
              "children": [
                "$440"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-price-night",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "night"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-rating",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "4.99"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-reviews",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body",
                "tone": "secondary"
              },
              "children": [
                "337 reviews"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-checkin",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "CHECK-IN",
                "2/6/2023"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-checkout",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm"
              },
              "children": [
                "CHECKOUT",
                "2/11/2023"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-guests",
              "component": "Dropdown",
              "props": {
                "size": "md",
                "label": "GUESTS",
                "items": [
                  {
                    "value": "1",
                    "label": "1 guest"
                  },
                  {
                    "value": "2",
                    "label": "2 guests"
                  },
                  {
                    "value": "3",
                    "label": "3 guests"
                  },
                  {
                    "value": "4",
                    "label": "4 guests"
                  }
                ]
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-reserve",
              "component": "Button",
              "props": {
                "variant": "primary",
                "size": "l"
              },
              "children": [
                "Reserve"
              ],
              "states": [
                "default"
              ],
              "bindings": {
                "onClick": {
                  "name": "goBooking",
                  "purpose": "Navigate to /booking"
                }
              }
            },
            {
              "id": "ld-no-charge",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "You won’t be charged yet"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-price-nights",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "500 x 5 nights · $2,500"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-discount",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Long stay discount · -$300"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-cleaning",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Cleaning fee · $200"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-service",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Service fee · $0"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-total-label",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "Total before taxes"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-total",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body"
              },
              "children": [
                "$2,400"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-report",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "리스팅 신고하기"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "ld-insp-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Seoul"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-insp-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Busan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-insp-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Jeju"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "ld-insp-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Jeonju"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "ld-footer-copy",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "media": []
    },
    {
      "name": "BookingConfirmation",
      "path": "/booking",
      "title": "Booking Confirmation",
      "evidence": "Figma node 3311:3538 (Booking), my-website/figma/BookingConfirmation.png; spec my-docs/specs/plan.md Website > BookingConfirmation; spec my-docs/specs/spec.md Story 2",
      "responsive": "Desktop 1440px viewport; no responsive breakpoints defined in source",
      "sections": [
        {
          "id": "header",
          "tag": "div",
          "items": [
            {
              "id": "bc-header-logo",
              "component": "Link",
              "props": {
                "href": "/"
              },
              "children": [
                {
                  "id": "bc-header-logo-img",
                  "image": "airbnb-logo",
                  "alt": "Airbnb"
                }
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-header-host",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "md"
              },
              "children": [
                "Become a Host"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-header-globe",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Language"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-header-menu",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Main menu"
              },
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "title-row",
          "tag": "div",
          "items": [
            {
              "id": "bc-back",
              "component": "IconButton",
              "props": {
                "variant": "ghost",
                "size": "md",
                "label": "Back"
              },
              "states": [
                "default"
              ],
              "bindings": {
                "onClick": {
                  "name": "goListing",
                  "purpose": "Navigate to /listing"
                }
              }
            },
            {
              "id": "bc-title",
              "component": "Text",
              "props": {
                "as": "h1",
                "variant": "title"
              },
              "children": [
                "Confirm and pay"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "step-1",
          "items": [
            {
              "id": "bc-step1-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "1. Choose when to pay"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-pay-full",
              "component": "RadioButton",
              "props": {
                "orientation": "vertical",
                "label": "Pay £340.91 now"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-pay-deferred",
              "component": "RadioButton",
              "props": {
                "orientation": "vertical",
                "label": "Pay £0 now",
                "subText": "£340.91 charged on 13 Jan 2027. No extra fees."
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-pay-klarna",
              "component": "RadioButton",
              "props": {
                "orientation": "vertical",
                "label": "Pay in 3 payments with Klarna",
                "subText": "3 payments of £113.63 each (0% APR). 18+, T&C apply"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-next",
              "component": "Button",
              "props": {
                "variant": "primary",
                "size": "m"
              },
              "children": [
                "Next"
              ],
              "states": [
                "default"
              ],
              "bindings": {
                "onClick": {
                  "name": "showDemoMessage",
                  "purpose": "Show Thanks! This is a demo. No payment was made."
                }
              }
            }
          ]
        },
        {
          "id": "step-2",
          "items": [
            {
              "id": "bc-step2-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "2. Add a payment method"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "step-3",
          "items": [
            {
              "id": "bc-step3-title",
              "component": "Text",
              "props": {
                "as": "h2",
                "variant": "title"
              },
              "children": [
                "3. Review your reservation"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "summary",
          "items": [
            {
              "id": "bc-summary-card",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-stay-name",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "STAY 2572"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-stay-rating",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "4.98 (487)"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-stay-badge",
              "component": "Badge",
              "props": {
                "tone": "neutral"
              },
              "children": [
                "Guest favourite"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-cancel",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body-sm"
              },
              "children": [
                "Free cancellation",
                "Cancel before 21 January for a full refund."
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-cancel-link",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Full policy"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-dates",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Dates",
                "22–24 Jan 2027"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-dates-change",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Change"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-guests",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Guests",
                "1 adult"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-guests-change",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Change"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-price-label",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Price details"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-price-line",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "2 nights x £170.46 · £340.91"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-total-label",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "Total"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-total",
              "component": "Text",
              "props": {
                "as": "p",
                "variant": "body"
              },
              "children": [
                "£340.91"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-gbp",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "GBP"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-breakdown",
              "component": "Link",
              "props": {
                "variant": "subtle",
                "size": "sm"
              },
              "children": [
                "Price breakdown"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "notice",
          "items": [
            {
              "id": "bc-notice",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Rare find! This place is usually booked"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "inspiration",
          "items": [
            {
              "id": "bc-insp-1",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Seoul"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-insp-2",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Busan"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-insp-3",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Jeju"
              ],
              "states": [
                "default"
              ]
            },
            {
              "id": "bc-insp-4",
              "component": "Card",
              "props": {
                "cardType": "default"
              },
              "children": [
                "Jeonju"
              ],
              "states": [
                "default"
              ]
            }
          ]
        },
        {
          "id": "footer",
          "tag": "div",
          "items": [
            {
              "id": "bc-footer-copy",
              "component": "Text",
              "props": {
                "as": "span",
                "variant": "body-sm",
                "tone": "secondary"
              },
              "children": [
                "© 2026 Airbnb, Inc."
              ],
              "states": [
                "default"
              ]
            }
          ]
        }
      ],
      "media": []
    }
  ]
}
```

## Evidence table

| Topic | Sourced facts and evidence | AI interpretation | Student decision/correction |
|---|---|---|---|
| Complete screens, sections, copy, data and optional matching images | Figma node 3311:2771 (Home), my-website/figma/Home.png; spec my-docs/specs/plan.md Website → Home | Header, Hero, 3 city sections (Seoul/Tokyo/Hong Kong), Inspiration, Footer | Figma structure chosen over plan for stay sections and Hero copy |
| Parts, public props, eligible scope and versions | Catalog lookup for Text, Button, IconButton, Icon, Link, Card, Badge, Search, Tabs, Notification | All parts available; Card used with cardType "default" for stay cards | — |
| Routes, events, and real/demo outcomes | Spec Story 3 (FR-008 to FR-017) | All interactions are demo except logo → / | — |
| Layout tokens, viewports and responsive behavior | Figma 1440px desktop; no responsive breakpoints in source | Flex column root, grid footer, flex rows for card sections | No responsive defined |

## Q&A

| Question ID | Decision needed, choices and impact | Student answer | Status |
|---|---|---|---|
| Q-01 | Stay section structure: Figma (3 cities, 4 cards each) vs Plan (Seoul only, 12 cards + chips) | Figma: 3 cities, 4 cards each | answered |
| Q-02 | Hero title copy: Figma ("Find stays that feel like home — wherever the trip takes you.") vs Plan ("Start Your Trip with Airbnb") | Figma copy | answered |
| Q-03 | "Your reservations" section: include (plan) or skip (Figma) | Skip it | answered |
| Q-04 | Stay card copy: Figma mix (Private room in SF + Groveland) vs Plan (all Groveland) | Match Figma | answered |
