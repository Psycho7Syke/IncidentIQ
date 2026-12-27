
export const initialIncidents = [
  {
    id: "INC-1001",
    title: "API Gateway returning 503 errors",
    description: "Users are experiencing intermittent API failures.",
    priority: "Critical",
    status: "Investigating",
    serviceId: "SRV-001",
    assignedTo: "Alex Morgan",
    createdAt: "2026-12-25T08:30:00Z",
    updatedAt: "2026-12-25T09:15:00Z",
    resolvedAt: null,
    timeline: [
      {
        id: "UPD-1001",
        status: "Open",
        message: "Incident reported by the monitoring team.",
        author: "Alex Morgan",
        timestamp: "2026-12-25T08:30:00Z"
      },
      {
        id: "UPD-1002",
        status: "Investigating",
        message: "Engineering team is investigating API failures.",
        author: "Sarah Chen",
        timestamp: "2026-12-25T09:15:00Z"
      }
    ]
  },
  {
    id: "INC-1002",
    title: "Payment processing delays",
    description: "Payment requests are taking longer than expected.",
    priority: "High",
    status: "Identified",
    serviceId: "SRV-002",
    assignedTo: "Sarah Chen",
    createdAt: "2026-12-24T06:00:00Z",
    updatedAt: "2026-12-24T07:30:00Z",
    resolvedAt: null,
    timeline: []
  },
  {
    id: "INC-1003",
    title: "User login failures",
    description: "Some users cannot log in to their accounts.",
    priority: "High",
    status: "Open",
    serviceId: "SRV-003",
    assignedTo: "James Wilson",
    createdAt: "2026-12-24T11:00:00Z",
    updatedAt: "2026-12-24T11:00:00Z",
    resolvedAt: null,
    timeline: []
  },
  {
    id: "INC-1004",
    title: "Dashboard loading slowly",
    description: "Dashboard pages have increased loading times.",
    priority: "Medium",
    status: "Investigating",
    serviceId: "SRV-004",
    assignedTo: "Alex Morgan",
    createdAt: "2026-12-23T09:00:00Z",
    updatedAt: "2026-12-23T10:00:00Z",
    resolvedAt: null,
    timeline: []
  },
  {
    id: "INC-1005",
    title: "Email notifications delayed",
    description: "Notification emails are arriving late.",
    priority: "Low",
    status: "Resolved",
    serviceId: "SRV-005",
    assignedTo: "Emily Davis",
    createdAt: "2026-12-22T08:00:00Z",
    updatedAt: "2026-12-22T10:00:00Z",
    resolvedAt: "2026-12-22T10:00:00Z",
    timeline: []
  },
  {
    id: "INC-1006",
    title: "Database connection timeout",
    description: "Database connections are timing out intermittently.",
    priority: "Critical",
    status: "Resolved",
    serviceId: "SRV-004",
    assignedTo: "James Wilson",
    createdAt: "2026-12-21T05:00:00Z",
    updatedAt: "2026-12-21T07:00:00Z",
    resolvedAt: "2026-12-21T07:00:00Z",
    timeline: []
  },
  {
    id: "INC-1007",
    title: "File upload failures",
    description: "Large file uploads are failing for some users.",
    priority: "Medium",
    status: "Identified",
    serviceId: "SRV-006",
    assignedTo: "Emily Davis",
    createdAt: "2026-12-20T12:00:00Z",
    updatedAt: "2026-12-20T13:00:00Z",
    resolvedAt: null,
    timeline: []
  },
  {
    id: "INC-1008",
    title: "Search results not updating",
    description: "Search results are showing outdated information.",
    priority: "Low",
    status: "Resolved",
    serviceId: "SRV-003",
    assignedTo: "Sarah Chen",
    createdAt: "2026-12-19T08:00:00Z",
    updatedAt: "2026-12-19T09:30:00Z",
    resolvedAt: "2026-12-19T09:30:00Z",
    timeline: []
  }
];
