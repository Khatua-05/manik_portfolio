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
    meta: 'School education',
    info: 'Completed secondary education at Khagda Pallishree High School.',
  },
{
    title: 'Bachelor of Computer Applications (BCA)',
    sub: 'Cambridge Institute of Management Studies',
    meta: 'Passing year: 2026',
    info: 'Undergraduate education in computer applications and information technology.',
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
export const projects = [1, 2].map(n => ({ name: `[Project ${n} name]`, category: '[Category]', desc: '[Short description]', tech: '[Technologies used]', approach: '[Testing approach]', role: '[Your responsibilities]', image: '' }))
export const achievements = { Academic: '[Add achievement]', Professional: '[Add milestone]', Training: '[Add training achievement]', Personal: '[Add accomplishment]' }
