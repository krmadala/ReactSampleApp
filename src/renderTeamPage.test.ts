import { describe, expect, it } from 'vitest'
import { renderTeamPage } from './renderTeamPage.ts'
import { teamMembers } from './teamData.ts'

describe('renderTeamPage', () => {
  it('renders heading and all team members', () => {
    const html = renderTeamPage(teamMembers)

    expect(html).toContain('Team Directory')
    expect(html).toContain('Ava Patel')
    expect(html).toContain('Noah Kim')
    expect(html).toContain('Mia Johnson')
    expect(html.match(/class="member-card"/g)?.length).toBe(teamMembers.length)
  })
})
