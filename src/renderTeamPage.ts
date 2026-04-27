import type { TeamMember } from './teamData.ts'

export function renderTeamPage(members: TeamMember[]): string {
  const rows = members
    .map(
      (member) => `
        <li class="member-card">
          <h2>${member.name}</h2>
          <p><strong>Role:</strong> ${member.role}</p>
          <p><strong>Location:</strong> ${member.location}</p>
        </li>
      `,
    )
    .join('')

  return `
    <main class="page">
      <h1>Team Directory</h1>
      <p class="description">A simple page showing sample team data.</p>
      <ul class="member-list">${rows}</ul>
    </main>
  `
}
