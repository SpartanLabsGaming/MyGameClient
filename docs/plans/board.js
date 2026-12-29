/* board.js: board.json as a script, written by plan/scripts/embed.js beside the board for its live view (plan/RULES.md §1). Do not edit: edit board.json and re-embed. */
window.dashboardLive&&window.dashboardLive("board",
{
  "schema": "work-board/1",
  "repo": "SpartanLabsGaming/MyGameClient",
  "generated": "2026-12-29T20:40:30Z",
  "asOf": "2026-12-29",
  "tree": {
    "ref": "master",
    "sha": "02974ac"
  },
  "links": {},
  "systems": [],
  "groups": [
    {
      "key": "11",
      "issue": 11,
      "title": "The client on SpartanGraphics and SpartanUI (tracking)",
      "board": null
    },
    {
      "key": "other",
      "issue": null,
      "title": "Other runs, oldest first",
      "board": null
    }
  ],
  "rows": [
    {
      "issue": 11,
      "title": "The client on SpartanGraphics and SpartanUI (tracking)",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [
        {
          "issue": 9,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 165,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 7,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-parent-org"
        }
      ],
      "blocks": [
        {
          "issue": 9,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 13,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 12,
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": null,
      "run": null,
      "group": "11",
      "order": 0
    },
    {
      "issue": 9,
      "title": "The compiler and the Gradle wrapper move to the build framework's",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [
        {
          "issue": 70,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-parent-org"
        }
      ],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "hold": "blocks"
        },
        {
          "issue": 65,
          "repo": "SpartanLaboratories/SpartanLabsBuildFramework",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 0
    },
    {
      "issue": 12,
      "title": "Build the client on the released SpartanGraphics and SpartanUI",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [
        {
          "issue": 7,
          "repo": "SpartanLaboratories/SpartanUI",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-parent-org"
        },
        {
          "issue": 1,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-parent-org"
        },
        {
          "issue": 11,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        }
      ],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 1
    },
    {
      "issue": 13,
      "title": "GameClient replaces the client's own networking",
      "state": "OPEN",
      "created": "2026-12-25",
      "parent": null,
      "waitsOn": [
        {
          "issue": 11,
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-repository"
        },
        {
          "issue": 19,
          "repo": "SpartanLabsGaming/MyGameServer",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        },
        {
          "issue": 166,
          "repo": "SpartanLabsGaming/MyGameTools",
          "state": "OPEN",
          "build": "blocking",
          "locality": "local-organization"
        }
      ],
      "blocks": [
        {
          "issue": 22,
          "repo": "SpartanLaboratories/SpartanGraphics",
          "state": "OPEN",
          "hold": "blocks"
        }
      ],
      "board": null,
      "folder": null,
      "branch": null,
      "system": null,
      "unassigned": true,
      "step": null,
      "detail": "",
      "qa": [],
      "status": "not-started",
      "tracker": {
        "branch": null,
        "pr": null
      },
      "active": false,
      "landed": null,
      "reconciliation": null,
      "systemName": "no system",
      "run": null,
      "group": "other",
      "order": 2
    }
  ],
  "roadmap": [
    {
      "issue": 11,
      "title": "The client on SpartanGraphics and SpartanUI (tracking)",
      "state": "OPEN",
      "board": null,
      "items": []
    }
  ],
  "unscheduled": [
    {
      "issue": 13,
      "title": "GameClient replaces the client's own networking",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 12,
      "title": "Build the client on the released SpartanGraphics and SpartanUI",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 10,
      "title": "A state board for the repository",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 9,
      "title": "The compiler and the Gradle wrapper move to the build framework's",
      "labels": [],
      "created": "2026-12-25",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 8,
      "title": "Group imports as the Commenting page sets out",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 7,
      "title": "Set a Java floor apart from the toolchain",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 6,
      "title": "Log through kotlin-logging instead of slf4j directly",
      "labels": [],
      "created": "2026-11-21",
      "system": null,
      "unassigned": true
    },
    {
      "issue": 4,
      "title": "Adopt the organization's Dokka and project site standard",
      "labels": [],
      "created": "2026-11-08",
      "system": null,
      "unassigned": true
    }
  ],
  "issues": [
    {
      "issue": 1,
      "state": "CLOSED",
      "stateReason": "COMPLETED",
      "created": "2026-09-06",
      "closedAt": "2026-09-07",
      "title": "Address objects by stable entity id, not list position (GameTools 3.1.0)"
    },
    {
      "issue": 4,
      "state": "OPEN",
      "created": "2026-11-08"
    },
    {
      "issue": 6,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 7,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 8,
      "state": "OPEN",
      "created": "2026-11-21"
    },
    {
      "issue": 9,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 10,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 11,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 12,
      "state": "OPEN",
      "created": "2026-12-25"
    },
    {
      "issue": 13,
      "state": "OPEN",
      "created": "2026-12-25"
    }
  ]
}
);
