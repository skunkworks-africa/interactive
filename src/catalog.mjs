export const templates = [
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "estate-management",
    "name": "Estate management",
    "audience": "Body corporates and estates",
    "hook": "See maintenance and assets in one place.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Water supply",
        "status": "Inspection due",
        "description": "Sample water supply near Block A; review the inspection requirement.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          2,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Access gate",
        "status": "Service due",
        "description": "Sample gate motor maintenance task.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          1,
          1
        ]
      },
      {
        "id": "asset-3",
        "name": "Parking lighting",
        "status": "Operational",
        "description": "Sample lighting asset with no open issue.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          3
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "hair-and-beauty",
    "name": "Hair & beauty",
    "audience": "Salons and barbers",
    "hook": "Let customers explore services before booking.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Styling station",
        "status": "Available",
        "description": "Sample styling service and appointment availability.",
        "x": -3,
        "z": 0,
        "size": [
          2,
          2,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Wash station",
        "status": "Reserved",
        "description": "Sample hair wash service slot.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          1,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Treatment room",
        "status": "Available",
        "description": "Sample beauty treatment room.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          3
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "local-retail",
    "name": "Local retail",
    "audience": "Spaza shops and second-hand shops",
    "hook": "Bring the shop into your customer's pocket.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Pantry shelf",
        "status": "12 items",
        "description": "Fictional pantry stock for browsing.",
        "x": -3,
        "z": 0,
        "size": [
          2,
          3,
          1
        ]
      },
      {
        "id": "asset-2",
        "name": "Household shelf",
        "status": "8 items",
        "description": "Fictional household products for browsing.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          2,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Collection counter",
        "status": "Open",
        "description": "Example collection and ordering point.",
        "x": 3,
        "z": -1,
        "size": [
          3,
          1,
          1
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "automotive",
    "name": "Automotive",
    "audience": "Dealerships and used-car retailers",
    "hook": "Explore the vehicle before visiting the showroom.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Vehicle A",
        "status": "Demo model",
        "description": "Illustrative compact vehicle, not an actual listing.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          1,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Vehicle B",
        "status": "Demo model",
        "description": "Illustrative utility vehicle, not an actual listing.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          2,
          3
        ]
      },
      {
        "id": "asset-3",
        "name": "Display bay",
        "status": "Available",
        "description": "Example vehicle configuration and showroom space.",
        "x": 3,
        "z": -1,
        "size": [
          3,
          1,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "property",
    "name": "Property",
    "audience": "Estate agents and landlords",
    "hook": "Explore the space before you drive there.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Living area",
        "status": "Example layout",
        "description": "Illustrative living space; dimensions are not a surveyed plan.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          2,
          3
        ]
      },
      {
        "id": "asset-2",
        "name": "Bedroom",
        "status": "Example layout",
        "description": "Illustrative bedroom area.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          2,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Kitchen",
        "status": "Example layout",
        "description": "Illustrative kitchen and fitted storage.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "logistics",
    "name": "Logistics",
    "audience": "Fleet operators and clearance agents",
    "hook": "Visualise cargo and fleet movements.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Dispatch bay",
        "status": "Ready",
        "description": "Fictional shipment awaiting dispatch.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          1,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Transit vehicle",
        "status": "In transit",
        "description": "Illustrative fleet position, not live tracking.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          1,
          3
        ]
      },
      {
        "id": "asset-3",
        "name": "Clearance depot",
        "status": "Review",
        "description": "Sample shipment paperwork checkpoint.",
        "x": 3,
        "z": -1,
        "size": [
          3,
          2,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "commodity-trading",
    "name": "Commodity trading",
    "audience": "Traders and supply-chain teams",
    "hook": "Explore the physical journey behind a trade.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Storage depot",
        "status": "Sample stock",
        "description": "Fictional commodity inventory; no live pricing.",
        "x": -3,
        "z": 0,
        "size": [
          2,
          3,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Transport hub",
        "status": "In transit",
        "description": "Example freight movement.",
        "x": 0,
        "z": 1,
        "size": [
          3,
          1,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Delivery terminal",
        "status": "Scheduled",
        "description": "Example destination and delivery status.",
        "x": 3,
        "z": -1,
        "size": [
          3,
          2,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "healthcare",
    "name": "Healthcare",
    "audience": "Clinics and remote care providers",
    "hook": "Make care pathways easier to understand.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Reception",
        "status": "Information",
        "description": "Illustrative patient navigation and appointment information.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          1,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Consultation room",
        "status": "Information",
        "description": "Example room orientation; no patient records.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          2,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Education station",
        "status": "Information",
        "description": "Illustrative health education; not medical diagnosis.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "manufacturing",
    "name": "Manufacturing",
    "audience": "Factories and industrial facilities",
    "hook": "Explore equipment and inspection workflows.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Production line",
        "status": "Running",
        "description": "Fictional machine status; not connected telemetry.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          2,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Storage unit",
        "status": "Inspection due",
        "description": "Sample material storage inspection.",
        "x": 0,
        "z": 1,
        "size": [
          2,
          3,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Control station",
        "status": "Operational",
        "description": "Illustrative control room with no live connection.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "telecommunications",
    "name": "Telecommunications",
    "audience": "ISPs and infrastructure installers",
    "hook": "Visualise infrastructure without climbing a tower.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Access node",
        "status": "Operational",
        "description": "Sample network access asset.",
        "x": -3,
        "z": 0,
        "size": [
          2,
          2,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Tower",
        "status": "Inspection due",
        "description": "Fictional tower inspection schedule.",
        "x": 0,
        "z": 1,
        "size": [
          1,
          4,
          1
        ]
      },
      {
        "id": "asset-3",
        "name": "Distribution point",
        "status": "Operational",
        "description": "Example distribution equipment.",
        "x": 3,
        "z": -1,
        "size": [
          3,
          1,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "events-and-hospitality",
    "name": "Events & hospitality",
    "audience": "Venues, events and hospitality teams",
    "hook": "Explore the venue before the event.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Reception",
        "status": "Open",
        "description": "Example welcome and check-in area.",
        "x": -3,
        "z": 0,
        "size": [
          3,
          1,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Main venue",
        "status": "Example layout",
        "description": "Illustrative arrangement for event planning.",
        "x": 0,
        "z": 1,
        "size": [
          3,
          2,
          3
        ]
      },
      {
        "id": "asset-3",
        "name": "Service area",
        "status": "Available",
        "description": "Sample catering and service zone.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          2
        ]
      }
    ]
  },
  {
    "schemaVersion": "1.0",
    "version": "1.0.0",
    "id": "education",
    "name": "Education",
    "audience": "Training providers and workshops",
    "hook": "Practise the process before the real task.",
    "demoMode": true,
    "rendering": {
      "preferred": "webgl",
      "fallback": "svg"
    },
    "modules": [
      "scene",
      "directory",
      "summary"
    ],
    "assets": [
      {
        "id": "asset-1",
        "name": "Learning station",
        "status": "Module 1",
        "description": "Illustrative equipment familiarisation activity.",
        "x": -3,
        "z": 0,
        "size": [
          2,
          2,
          2
        ]
      },
      {
        "id": "asset-2",
        "name": "Practice station",
        "status": "Module 2",
        "description": "Fictional practical training scenario.",
        "x": 0,
        "z": 1,
        "size": [
          3,
          1,
          2
        ]
      },
      {
        "id": "asset-3",
        "name": "Review station",
        "status": "Module 3",
        "description": "Example guided review and reflection.",
        "x": 3,
        "z": -1,
        "size": [
          2,
          2,
          2
        ]
      }
    ]
  }
];
export const solutions = [
  [
    "virtual-showrooms",
    "Virtual showrooms",
    "Let customers explore a product or space remotely.",
    "automotive"
  ],
  [
    "digital-twins",
    "Digital twins",
    "Visualise assets and inspection workflows.",
    "manufacturing"
  ],
  [
    "interactive-catalogues",
    "Interactive catalogues",
    "Build a low-data product browsing experience.",
    "local-retail"
  ],
  [
    "business-visualisation",
    "Business visualisation",
    "Make operational information spatial and understandable.",
    "estate-management"
  ],
  [
    "product-configurators",
    "Product configurators",
    "Explore product options in an interactive environment.",
    "automotive"
  ],
  [
    "operational-dashboards",
    "Operational dashboards",
    "Explore sample fleet and operational statuses.",
    "logistics"
  ],
  [
    "virtual-tours",
    "Virtual tours",
    "Navigate a schematic representation of a space.",
    "property"
  ],
  [
    "training-simulations",
    "Training simulations",
    "Explore a guided equipment familiarisation experience.",
    "education"
  ]
];
