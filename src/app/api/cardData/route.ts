export async function GET() {
    return Response.json([
  {
    "title": "Change Request",
    "badge": "03",
    "description": "It is a long established fact that a reader will be distracted by layout",
    "details": null
  },
  {
    "title": "Version History",
    "badge": "05",
    "description": "There are many variations of majority have suffered",
    "details": [
      { "label": "Last updated by", "value": "Ryan David" },
      { "label": "Last updated at", "value": "25/10/2025" },
      { "label": "Last approved by", "value": "Laura Angela" },
      { "label": "Last approved at", "value": "30/10/2025" }
    ]
  }
]
);
}
