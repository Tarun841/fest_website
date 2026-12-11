import kvRamana from '../assets/images/team/kv-ramana-avatar.jpg'
import sumalatha from '../assets/images/team/sumalatha-lingamgunta-avatar.jpg'
import krishnaMohan from '../assets/images/team/krishna-mohan-ankala-avatar.jpg'

/*
 * Organising committee, in display order. Each person is listed once. Groups
 * without confirmed members are hidden (no placeholder names). `photo` is
 * optional: cards without one show just the name and role. Photos are square
 * crops (300x300) of the originals in the same folder, centred on the face.
 * `showTitle` puts the group's title above its cards.
 */
export const TEAM_GROUPS = [
  {
    id: 'faculty',
    title: 'Faculty coordinators',
    members: [
      { name: 'Dr. K V Ramana', role: 'Senior Professor & Head, Dept. of CSE', photo: kvRamana },
      { name: 'Dr. Sumalatha Lingamgunta', role: 'Professor, Dept. of CSE', photo: sumalatha },
      { name: 'Dr. Krishna Mohan Ankala', role: 'Professor, Dept. of CSE', photo: krishnaMohan },
    ],
  },
  {
    id: 'students',
    title: 'Student coordinators',
    showTitle: true,
    members: [
      { name: 'V. Thirtha Prasad', role: 'Student Coordinator, AIML' },
      { name: 'Y. Kowshik', role: 'Student Coordinator, CSE' },
      { name: 'V. Manohar', role: 'Student Coordinator, CSE' },
      { name: 'R. Mounica', role: 'Student Coordinator, AIML' },
      { name: 'V. Kavya Sree', role: 'Student Coordinator, CSE' },
      { name: 'K. Lahari', role: 'Student Coordinator, AIML' },
    ],
  },
  { id: 'teams', title: 'Event & functional teams', members: [] },
].filter((group) => group.members.length > 0)
