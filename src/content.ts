// EDIT EVERYTHING HERE. Text in [square brackets] is a placeholder.
// Files go in /public; then write the file name, e.g. photo: 'photo.jpg'
export const me = {
  photo: 'photo.jpg', resume: 'Manik.pdf',
  formEndpoint: '', // e.g. https://formspree.io/f/yourId
  intro: 'I am a BCA graduate trained in software testing at QSpiders. I want to help teams ship reliable software by testing carefully and reporting clearly.',
  about: {
    'Full name': 'Manik Khatua', Location: 'Khagda, Egra, Purba Medinipur, West Bengal, 721452',
    Education: 'Bachelor of Computer Applications (BCA)',
    'Career interests': 'Software QA, manual testing, web application testing, quality engineering',
    'Personal interests': 'Listing Music', Languages: 'Bengoli , Hindi , English', Strengths: 'Adaptable',
  },
  contact: { Email: 'khatuamanik58@gmail.com', Phone: '8116898118', Location: 'Khagda, Egra, Purba Medinipur, West Bengal, 721452' },
  links: { LinkedIn: 'https://www.linkedin.com/in/manik-khatua-99254536b?utm_source=share_via&utm_content=profile&utm_medium=member_android', GitHub: 'https://github.com/'}, // full https:// URLs
}
const edu = (title: string) => ({ title, sub: '[Institution] | [Board or university]', meta: '[Passing year] | [Percentage or CGPA] | [Location]', info: '[Additional information]' })
export const education = [{title: 'School education', sub: 'Khagda Pallishree High School | WBBSE', meta: '2021 | 79.28 | Khagda', 'Secondary education', 'Higher Secondary education', 'College education', 'Bachelor of Computer Applications (BCA)'].map(edu)
export const experience = [{ title: '[Job designation]', sub: '[Company name] | [Employment type]', meta: '[Joining date] to [Leaving date or Present]', info: 'Responsibilities: [Add]. Skills gained: [Add]. Delete this entry if not applicable.' }]
export const training = [
  { title: 'Software Testing training', sub: 'QSpiders (training, not employment)', meta: '[Start date] to [Completion date] | [Location]', info: '[Topics covered and course completion details]' },
  { title: '[Internship title, if any]', sub: '[Organisation]', meta: '[Dates]', info: '[Details, or delete]' },
]
// Remove anything you cannot discuss in an interview. Add 'Jira' or 'SQL' only once confirmed.
export const skills = {
  'Software testing': ['Manual Testing', 'Functional Testing', 'Regression Testing', 'Smoke Testing', 'Sanity Testing', 'Exploratory Testing', 'Test Case Design', 'Bug Reporting'],
  'Tools and technologies': ['Selenium', 'Python', 'Excel'],
}
// file: image or PDF in /public
export const certificates = [{ name: '[QSpiders certificate title]', date: '[Issue date]', id: '[Certificate ID]', file: '' }]
export const projects = [1, 2].map(n => ({ name: `[Project ${n} name]`, category: '[Category]', desc: '[Short description]', tech: '[Technologies used]', approach: '[Testing approach]', role: '[Your responsibilities]', image: '' }))
export const achievements = { Academic: '[Add achievement]', Professional: '[Add milestone]', Training: '[Add training achievement]', Personal: '[Add accomplishment]' }
