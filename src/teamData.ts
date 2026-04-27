export type TeamMember = {
  id: number
  name: string
  role: string
  location: string
}

export const teamMembers: TeamMember[] = [
  { id: 1, name: 'Ava Patel', role: 'Frontend Developer', location: 'Toronto' },
  { id: 2, name: 'Noah Kim', role: 'Backend Developer', location: 'Seattle' },
  { id: 3, name: 'Mia Johnson', role: 'QA Engineer', location: 'Austin' },
]
