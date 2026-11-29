// Screen inventory and user flows, taken from the LMS - Motivity Figma file
// (page "Final Hifi- Layouts": Learner, Admin, Skill-Master and Content Authoriser modules).
window.LMS = {
  modules: [
    { id: 'learner', name: 'Learner', color: '#41d8ff', nav: 'Overview · Social Feed · Team Learning · Course Catalog · Achievements · Reports & Analytics · Settings',
      screens: [
        ['Overview', 'Greeting, search, calendar, notifications · 8 stat tiles (Modules Enrolled, Teams, Social Feed posts, Content Consumed, Leaderboard Rank, Learner Analytics, Certificates Earned, Course in Progress) · My Journey checklist · Let\'s start learning · New Courses · Top Recommendations · Profile with AI Points, top-3 podium and leaderboard'],
        ['Social Feed', 'Start a post · certificate-of-achievement posts · like, comment, share · Achievements panel'],
        ['Team Learning', 'Tabs: All Teams · Created by me · Created by Others · team cards with members, lessons and Join Team'],
        ['Team detail', 'Team List (members) · team Courses · Invite Users'],
        ['Course Catalog', 'Tabs: Explore Modules · Enrolled Modules · Course Category filter · module cards'],
        ['Module detail', 'Micro Learning Module popup · Description · Enroll Now'],
        ['Course player', 'Video player · likes and views · Welcome to the course · Sequence of lessons (video, PDF) · Tags · Related videos'],
        ['Test', '15-question test · numbered question navigator · multiple-choice answers'],
        ['Score card', 'PASSED · 80% · Right / Wrong / Unanswered · Review One-By-One · Done'],
        ['Achievements', 'Tabs: Certifications · Badges · earned certificates · Recommended Certification Courses · rank, AI Points, podium and leaderboard'],
        ['Reports & Analytics', 'Modules Enrolled · Completed · In Progress · Not Started · course table with enrolled and end dates'],
        ['Settings', 'Profile and notification preferences']
      ] },
    { id: 'admin', name: 'Admin', color: '#3ddc97', nav: 'Dashboard · Social Feed · User Permissions · Gamifications · Teams · Skill Category · Survey · Reports · Settings',
      screens: [
        ['Overview', 'Hello Admin · tiles (users, teams, new users, leaderboard, content consumed) · Active Users chart · Timeline · Platform Usage · Top Skills · Completion Ratio'],
        ['User administration', 'Tabs: User list · Permissions · searchable table with edit and delete · Add user'],
        ['Add user', 'Employee ID, first name, email and role'],
        ['Gamifications', 'Tabs: Leaderboard Points · Gamification · rule list (first login of the day, module completion, quiz scores, social posts) with points per rule'],
        ['Team Learning', 'All teams, team members and team courses'],
        ['Social Feed', 'Moderate posts and achievements across the tenant'],
        ['Survey', 'Survey list with status, responses and dates · Add Survey form'],
        ['Reports', 'Tabs: Dashboard · By Learner Attributes · By Skill Category · By Learner · By Module · By Journeys · completion gauges and funnels · leaderboard report · export'],
        ['Settings', 'Tabs: Notifications (Email · In-App & Push · SMS · WhatsApp) · Logo & Name · Admin · Announcements']
      ] },
    { id: 'skill', name: 'Skill-Master', color: '#ffb547', nav: 'Dashboard · Social Feed · Courses · Teams · Skill Category · Journeys · Certificates · Settings',
      screens: [
        ['Dashboard', 'Hello Skill Master · tiles · course table with status toggles · Add New Course'],
        ['Add Course', 'Course name, description, skill, thumbnail · content types: YouTube, Video, Document, PDF, Web link, quizzes and assessments'],
        ['Course · Content Flow', 'Sections and lessons in order · upload and reorder · completion rules'],
        ['Course · Settings', 'Push and self enrolment · social learning · e-signature · target audience · tags and search keywords · due dates · reminder emails'],
        ['Course · Audience & Analytics', 'Completion per learner · activity-wise completion analytics'],
        ['Course · Survey Results / Social Feed', 'Survey builder ("Define your survey questions") and course discussion'],
        ['Skill Families', 'Skill family cards · Add New Skill Family / Skill Category'],
        ['Skills', 'Tabs: Modules · User Management · Analytics (module breakup, learner engagement, completion rates, time spent) · Social Feed'],
        ['Journeys', 'Journey cards · Add New Journey'],
        ['Journey · Configure', 'Journey details · module assignment: Assign all together, Assign in their order, Flexible, Rigid, Drip'],
        ['Journey · Sequence / Audience / Analytics', 'Ordered modules on a path · learner list · analytics by channel, journey and learner'],
        ['Add New Module', 'Module name, description, thumbnail']
      ] },
    { id: 'author', name: 'Content Authoriser', color: '#a78bfa', nav: 'Overview · Content Review · Social Feed · Team Learning · Course Catalog · Achievements · Settings',
      screens: [
        ['Overview', 'Pending Reviews 16 · Completed Reviews 142 · review table with status (Pending, Approved, Rejected) and Review action'],
        ['Content Review', 'Course overview (title, submitted by, category, level, description) · content items (PDF, video, link, document) with Preview · Review Decision comments · Approve / Reject']
      ] }
  ],
  flows: [
    { tag: 'Flow A · All roles', title: 'Sign in and land on the role home', color: '#ffb547', goal: 'Any user reaches the right tenant and the modules their role allows.',
      steps: [['Login', 'Motivity Labs login (Home page frames)'], ['?SSO or email', 'Internal staff vs external learners'], ['Verify', 'Credentials or company SSO'], ['?Tenant + role', 'Authentication success'], ['Role home', 'Learner, Admin, Skill-Master or Authoriser Overview']] },
    { tag: 'Flow B · Learner', title: 'Enrol, learn, pass the test, earn a certificate', color: '#41d8ff', goal: 'John finds a policy module, completes it and gets proof.',
      steps: [['Overview', 'My Journey shows pending policies'], ['Course Catalog', 'Explore Modules + category filter'], ['Module detail', 'Micro Learning Module · Enroll Now'], ['Course player', 'Video, sequence, related videos'], ['Test', '15 questions, numbered navigator'], ['?Passed', 'Score card: 80% · Right 8 / Wrong 2'], ['Achievements', 'Certificate added · recommended next'], ['Social Feed', 'Certificate post: like, comment']] },
    { tag: 'Flow C · Learner', title: 'Learn with a team', color: '#41d8ff', goal: 'Peers join a topic team and take its courses together.',
      steps: [['Overview', 'Teams: 02 · leaderboard rank'], ['Team Learning', 'All Teams · Created by me / Others'], ['Join Team', 'UI/UX, HR, SQL, Code Testing teams'], ['Team detail', 'Team List + team Courses'], ['Course player', 'Start a team course'], ['Achievements · Badges', 'Rank, AI Points, podium']] },
    { tag: 'Flow D · Skill-Master', title: 'Create and configure a course', color: '#ffb547', goal: 'Ravi builds a course, sets who gets it and tracks completion.',
      steps: [['Dashboard', 'Course table · Add New Course'], ['Add Course', 'Details + content types'], ['Content Flow', 'Sections, lessons, order'], ['Settings', 'Enrolment, audience, tags, due date'], ['?Submit', 'Sent to Content Authoriser'], ['Audience & Analytics', 'Completion per learner']] },
    { tag: 'Flow E · Skill-Master', title: 'Build a learning journey', color: '#ffb547', goal: 'Group modules into a guided path with rules.',
      steps: [['Journeys', 'Journey cards'], ['Add New Journey', 'Journey details'], ['?Assignment rule', 'All together · In order · Flexible · Rigid · Drip'], ['Sequence', 'Order modules on the path'], ['Audience', 'Pick learners'], ['Analytics', 'By channel, journey, learner']] },
    { tag: 'Flow F · Skill-Master', title: 'Organise skills', color: '#ffb547', goal: 'Keep the catalogue structured by skill family.',
      steps: [['Skill Families', 'Family cards'], ['Add New Skill Family', 'Name, description, thumbnail'], ['Courses', 'Courses inside the skill'], ['Skills · Modules', 'Modules under the skill'], ['Skills · Analytics', 'Engagement, completion, time spent']] },
    { tag: 'Flow G · Content Authoriser', title: 'Review and approve content', color: '#a78bfa', goal: 'Nothing reaches learners without a quality check.',
      steps: [['Overview', 'Pending 16 · Completed 142'], ['Review queue', 'Status: Pending / Approved / Rejected'], ['Content Review', 'Course overview + content items'], ['Preview items', 'PDF, video, link, document'], ['?Decision', 'Approve or Reject with comments'], ['Published', 'Appears in learner Course Catalog']] },
    { tag: 'Flow H · Admin', title: 'Run the tenant', color: '#3ddc97', goal: 'Meera adds people, sets rewards and reports on learning.',
      steps: [['Overview', 'Active users, platform usage, top skills'], ['User administration', 'User list · Permissions'], ['Add user', 'Employee ID, name, email, role'], ['Gamifications', 'Points per action'], ['Survey', 'Create and track surveys'], ['Reports', 'By learner, skill, module, journey'], ['Settings', 'Email, push, SMS, WhatsApp, branding']] }
  ]
};
