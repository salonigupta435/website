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
  gate: 'https://docs.google.com/spreadsheets/d/1gobvj_w0OqCT1VnqyZtdHaT-0Pfluk0wCqs8VarFEX8/gviz/tq?sheet=Gate&headers=1&range=A1:C10',
  signin: null,   // { form, entryWho, entryId } once the sign-in Form exists
  questions: [
    { n: 1, counts: true, text: 'Which app does each person in your group spend the most time on?',
      hint: 'One phone answers for the whole group. For each app, tap + once for every person who spends the most time on it.',
      options: ['YouTube', 'Instagram', 'WhatsApp', 'Wikipedia (I can hope!)'] },
    { n: 2, text: 'What does the line on the screen show?', open: true, hint: 'One or two words' },
    { n: 3, text: 'Out of 100 children, how many died before the age of 15?',
      options: ['25 then, 4 now', '48 then, 4 now', '48 then, 12 now', '70 then, 12 now'] },
    { n: 4, text: 'Which drug gets the money?',
      options: ['Early-stage cancer', 'Late-stage cancer'] },
    { n: 5, text: 'How many of your four acres do you plant with the new seed?',
      options: ['None', 'One acre', 'All four'] },
    { n: 6, text: 'What would make you plant more?', open: true, hint: 'A few words' },
    { n: 7, text: 'Which one went from 10% to 50% of homes in the fewest years?',
      options: ['Electricity', 'Radio', 'Color television', 'The internet'] },
    { n: 8, text: 'A problem in one of your schools',
      hint: 'One answer for your group. Please do not name the school or any teacher.',
      fields: ['Who has the problem?', 'Where?', 'What goes wrong?', 'Why does it happen?', 'What does it lead to?'] },
    { n: 9, fb: true, text: 'Feedback on this session', hint: 'On each line, 1 is poor and 5 is very good.',
      ratings: [['clarity', 'How clear was the session?'], ['useful', 'How useful was the session?'],
                ['follow', 'How easy was it, technically, to follow the session?'], ['audio', 'Audio quality'], ['video', 'Video quality'],
                ['switch', 'How easy was it to move between working with classmates and the lecture?']],
      fields: [['change', 'What should change in the next session?'], ['liked', 'What did you like about this session?'], ['takeaway', 'One takeaway for you']] }
  ]
};
