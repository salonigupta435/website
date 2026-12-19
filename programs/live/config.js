// Session 1 live answers: the list of questions for the phone page.
// Answers go into the Google Form "Session live answers (do not edit)" as: question number,
// answer, and a random code for the phone. The sign-in (email and the same code) goes into a
// second Form, so the answer sheet holds no email addresses.
window.LIVE = {
  session: 'Session 1',
  clientId: '71949764501-cgg91csigvu88q84ddt7aobcvs17ap7d.apps.googleusercontent.com',
  form: 'https://docs.google.com/forms/d/e/1FAIpQLSe1ZLL0t9daZTTYUEWgnxiUWLqT_3pUHsZVniUge_XwUpBylw/formResponse',
  entryQ: 'entry.182524938',
  entryA: 'entry.19837588',
  entryId: 'entry.1579882031',
  detectBlock: false,  // keep false: browsers refuse the check this flag switches on, and no answer is sent
  // which questions are open: the Sheet tab "Gate" (question, open, open in test mode)
  gate: 'https://docs.google.com/spreadsheets/d/1gobvj_w0OqCT1VnqyZtdHaT-0Pfluk0wCqs8VarFEX8/gviz/tq?sheet=Gate&headers=1&range=A1:C11',
  // attendance and groups: one row for each student, to a private Form and Sheet
  attend: { form: 'https://docs.google.com/forms/d/e/1FAIpQLSeWhIk8hlKhhQf3LIzMX2U6ngnv_VC-jhqJxzPhxWMQjmaBaA/formResponse', entry: 'entry.227882537' },
  // classmates' names for the group step: one file for each college, {c} = BVRITH, SVECW or VIT. Remove after the session.
  names: 'names-{c}.json',
  signin: null,   // { form, entryWho, entryId } once the sign-in Form exists
  questions: [
    { n: 1, group: true, text: 'Your group',
      hint: 'Only one person in your group fills this in.\nEveryone else: your attendance is marked. You are done.\nType each other member\'s name or roll number, then tap the match.' },
    { n: 2, counts: true, text: 'Which app does each person in your group spend the most time on?',
      hint: 'One phone answers for the whole group. For each app, tap + once for every person who spends the most time on it.',
      options: ['YouTube', 'Instagram', 'WhatsApp', 'Wikipedia (I can hope!)'] },
    { n: 3, text: 'What does the line on the screen show?', open: true, hint: 'One or two words' },
    { n: 4, text: 'Out of 100 children, how many died before the age of 15, 200 years ago and today?',
      options: ['25 then, 4 now', '48 then, 4 now', '48 then, 12 now', '70 then, 12 now'] },
    { n: 5, text: 'You head research at a pharmaceutical company. You have a fixed budget for one new drug. Which drug gets the money?',
      options: [['Early-stage cancer', 'Drug A. It could extend life from 9 to 12 years. Trials take 8 to 10 years.'],
                ['Late-stage cancer', 'Drug B. It could extend life from 9 to 12 months. Trials are short, and patients are easy to enroll.']] },
    { n: 6, text: 'You are a cotton farmer in Vidarbha in 2002. The new Bt cotton seed could give a quarter more cotton, but it costs four times your usual seed. How many of your four acres do you plant with the new seed?',
      options: ['None', 'One acre', 'All four'] },
    { n: 7, text: 'What would make you plant more of the new Bt cotton seed?', open: true, hint: 'A few words' },
    { n: 8, text: 'Which invention went from 10% of homes to 50% of homes in the United States in the fewest years?',
      options: ['Electricity', 'Radio', 'Color television', 'The internet'] },
    { n: 9, text: 'Describe one problem in a school that someone in your group attended.',
      hint: 'One answer for your group. Please do not name the school or any teacher.',
      fields: ['Who has the problem?', 'Where does it happen?', 'What goes wrong?', 'Why does it happen?', 'What does it lead to?'] },
    { n: 10, fb: true, text: 'Your feedback on today\'s session', hint: 'On each line, 1 is poor and 5 is very good.',
      ratings: [['clarity', 'How clear was the session?'], ['useful', 'How useful was the session?'],
                ['follow', 'How easy was it, technically, to follow the session?'], ['audio', 'How good was the audio?'], ['video', 'How good was the video?'],
                ['switch', 'How easy was it to move between working with classmates and the lecture?']],
      fields: [['change', 'What should change in the next session?'], ['liked', 'What did you like about this session?'], ['takeaway', 'One thing you learned that you will remember, either from your group discussion or from the lecture']] }
  ]
};
