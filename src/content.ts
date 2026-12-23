// EDIT EVERYTHING HERE. Text in [square brackets] is a placeholder.
// Files go in /public; then write the file name, e.g. photo: 'photo.jpg'
export const me = {
  photo: 'photo.jpg',
  resume: 'Manik.pdf',
  formEndpoint: '', // e.g. https://formspree.io/f/yourId
  intro: 'I am a BCA graduate from Cambridge Institute of Management Studies and a trained QA enthusiast who has completed Software Testing training at QSpiders. I am passionate about software quality, identifying defects, designing test cases and helping deliver reliable, user-friendly applications.',
  about: {
    'Full name': 'Manik Khatua',
    Location: 'Egra, Purba Medinipur, West Bengal',
    Education: 'Bachelor of Computer Applications (BCA)',
    'Passing year': '2026',
    'Career interests': 'Software Quality Assurance, Manual Testing, Functional Testing, Web Application Testing',
    'Personal interests': 'Listening to music and learning new technologies',
    Languages: 'Bengali, Hindi, English',
    Strengths: 'Adaptability, attention to detail and willingness to learn',
  },
contact: {
    Email: 'khatuamanik58@gmail.com',
    Phone: '8116898118',
    Location: 'Egra, Purba Medinipur, West Bengal',
  },   links: {
    LinkedIn: 'https://www.linkedin.com/in/manik-khatua-99254536b/',
    GitHub: 'https://github.com/Khatua-05',
  },
}
const edu = (title: string) => ({ title, sub: '[Institution] | [Board or university]', meta: '[Passing year] | [Percentage or CGPA] | [Location]', info: '[Additional information]' })
export const education = [
  {
    title: 'Secondary Education (Madhyamik)',
    sub: 'Khagda Pallishree High School',
    meta: 'Year of Passing: 2021 | Percentage: 79.28%',
    info: 'Completed secondary education at Khagda Pallishree High School.',
  },
  {
    title: 'Higher Secondary Education (H.S.)',
    sub: 'Basudevpur Hari Priya High School',
    meta: 'Year of Passing: 2023 | Percentage: 79.8%',
    info: 'Completed higher secondary education at Basudevpur Hari Priya High School.',
  },
  {
    title: 'Bachelor of Computer Applications (BCA)',
    sub: 'Cambridge Institute of Management Studies',
    meta: 'Year of Passing: 2026 | CGPA: 7.0',
    info: 'Completed a Bachelor of Computer Applications degree at Cambridge Institute of Management Studies.',
  },
]
export const experience = []
export const training = [
  {
    title: 'Software Testing Training',
    sub: 'QSpiders',
    meta: 'Training status: Completed',
    info: 'Completed software testing training with learning in manual testing, functional testing, test case design, bug reporting and software testing concepts.',
  },
]

// Remove anything you cannot discuss in an interview. Add 'Jira' or 'SQL' only once confirmed.
export const skills = {
  'Software Testing': [
    'Manual Testing',
    'Functional Testing',
    'Regression Testing',
    'Smoke Testing',
    'Sanity Testing',
    'Exploratory Testing',
    'Test Case Design',
    'Bug Reporting',
  ],
 'Tools and Technologies': [
    'Selenium',
    'Python',
    'Microsoft Excel',
  ],
}
// file: image or PDF in /public
export const certificates = [{ name: '[QSpiders certificate title]', date: '[Issue date]', id: '[Certificate ID]', file: '' }]
export const projects = [
  {
    name: 'Crowed Beta Testing',
    category: 'Beta Testing',
    desc: 'Practical beta testing experience focused on exploring application functionality and identifying issues.',
    tech: 'Web Applications, Manual Testing',
    approach: 'Exploratory Testing, Functional Testing and issue identification.',
    role: 'Participated in beta testing activities and observed application behaviour.',
    image: '',
  },
 {
    name: 'Aksharum School ERP Testing',
    category: 'School ERP Application Testing',
    desc: 'Practical testing of a School ERP application covering workflows for different school users and modules.',
    tech: 'Manual Testing, Test Cases, Microsoft Excel',
    approach: 'Functional Testing, Positive Testing, Negative Testing, Validation Testing and Exploratory Testing.',
    role: 'Worked on test scenarios, test cases, application workflows and identifying potential defects.',
    image: '',
  },
]
export const achievements = { Academic: '[Add achievement]', Professional: '[Add milestone]', Training: '[Add training achievement]', Personal: '[Add accomplishment]' }
