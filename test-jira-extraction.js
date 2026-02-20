require('dotenv').config();
const JiraClient = require('./jira-integration/jira-client.js');

const client = new JiraClient({
  jiraBaseUrl: process.env.JIRA_BASE_URL,
  jiraEmail: process.env.JIRA_EMAIL,
  jiraApiToken: process.env.JIRA_API_TOKEN,
  jiraProjectKey: process.env.JIRA_PROJECT_KEY
});

client.getStoryDetails('HC-1').then(details => {
  console.log('\n=== HC-1: ' + details.summary + ' ===\n');
  console.log('Acceptance Criteria Found:', details.acceptanceCriteria.length);
  console.log('\nCriteria:');
  details.acceptanceCriteria.forEach((ac, i) => {
    console.log(`  ${i+1}. ${ac}`);
  });
}).catch(e => {
  console.error('Error:', e.message);
});
