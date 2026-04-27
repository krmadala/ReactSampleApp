import './style.css'
import { teamMembers } from './teamData.ts'
import { renderTeamPage } from './renderTeamPage.ts'

const app = document.querySelector<HTMLDivElement>('#app')

if (app) {
  app.innerHTML = renderTeamPage(teamMembers)
}
