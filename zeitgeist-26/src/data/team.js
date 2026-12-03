/*
 * Organising committee. Only names listed in the brochure appear here, each
 * once; roles still need committee confirmation. Groups without confirmed
 * members are hidden (no placeholder names).
 */
export const TEAM_GROUPS = [
  {
    id: 'convener',
    title: 'Convener',
    members: [{ name: 'Dr. N. Ramakrishnaiah', role: 'Professor & Head, Department of CSE' }],
  },
  {
    id: 'faculty',
    title: 'Faculty coordinators',
    members: [{ name: 'Dr. A. Krishna Mohan', role: 'Faculty Coordinator' }],
  },
  { id: 'students', title: 'Student coordinators', members: [] },
  { id: 'teams', title: 'Event & functional teams', members: [] },
].filter((group) => group.members.length > 0)
