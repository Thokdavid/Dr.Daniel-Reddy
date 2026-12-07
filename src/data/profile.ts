export type SocialLink = {
  label: string
  url: string
  enabled: boolean
  ariaLabel: string
}

export const profile = {
  name: 'Dr. Daniel Reddy Thota',
  title: 'Associate Professor · Water & Environmental Engineering',
  email: 'daniel.reddy@amu.edu.et',
  phone: '+251936648143',
  location: 'Arba Minch, Ethiopia',
  orcid: '0000-0001-6701-0551',
  summary:
    'International academic and research professional in water supply, environmental engineering and environmental science. Experienced in university teaching, postgraduate and doctoral supervision, research leadership, curriculum development and international scholarly collaboration. Research focuses on water quality, groundwater and surface-water systems, climate resilience, wastewater treatment and pollutant transport.',
  intro:
    'Associate Professor and PhD Programme Coordinator at Arba Minch University with more than a decade of experience in higher education, research leadership and postgraduate supervision. Leads research on water quality, groundwater and surface-water systems, climate resilience, wastewater treatment and pollutant transport, and has supervised 24 MSc students and multiple PhD candidates.',
  resumeUrl: 'https://orcid.org/0000-0001-6701-0551',
  socialLinks: [] as SocialLink[],
  navigation: [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Experience', href: '#experience' },
    { label: 'Capabilities', href: '#skills' },
    { label: 'Education', href: '#education' },
    { label: 'Focus', href: '#focus' },
    { label: 'Contact', href: '#contact' },
  ],
  experience: [
    {
      organization: 'Arba Minch University, Ethiopia',
      role: 'Associate Professor · PhD Programme Coordinator',
      period: '2013–Present',
      location: 'Faculty of Water Supply and Environmental Engineering',
      details: [
        'Teach and coordinate postgraduate courses in water supply, sanitary and environmental engineering.',
        'Coordinate the PhD programme and supervise doctoral and MSc candidates.',
        'Lead research on water quality, groundwater and surface-water systems, and climate resilience.',
        'Developed and revised MSc and PhD curricula in water and environmental engineering.',
        'Published 33 journal articles and numerous international conference papers.',
        'Contribute to editorial boards and peer review for leading international journals.',
      ],
      emphasis: true,
    },
    {
      organization: 'Ellenki Institute of Science and Technology, India',
      role: 'Principal / Associate Professor',
      period: '2008–2013',
      location: 'Hyderabad, India',
      details: [
        'Held principal and associate professor roles in science and engineering education.',
        'Led academic administration, teaching and faculty coordination.',
        'Served as guest and visiting professor at JNTU, University of Hyderabad and Osmania University.',
        'Contributed to postdoctoral research on cloud seeding for drought mitigation (Meghamadhanam–2007).',
      ],
      emphasis: false,
    },
  ],
  education: [
    {
      school: 'Jawaharlal Nehru Technological University (JNTU), Hyderabad, India',
      degree: 'PhD — Environmental Science and Technology / Environmental Engineering',
      period: '2007',
    },
    {
      school: 'Jawaharlal Nehru Technological University (JNTU), Hyderabad, India',
      degree: 'MSc — Environmental Engineering / Environmental Science and Technology',
      period: '2003',
    },
    {
      school: 'Sri Venkateswara University, Tirupati, India',
      degree: 'BSc',
      period: '1999',
    },
  ],
  skills: [
    {
      title: 'Water & Environmental Engineering',
      items: [
        'Water supply systems',
        'Sanitary engineering',
        'Environmental engineering',
        'Water quality',
        'Wastewater treatment',
        'Groundwater & surface-water',
      ],
    },
    {
      title: 'Research & Innovation',
      items: [
        'Research leadership',
        'Field studies',
        'Climate resilience',
        'Pollutant transport',
        'Morphometric studies',
        'Machine-learning applications',
      ],
    },
    {
      title: 'Teaching & Supervision',
      items: [
        'MSc & PhD teaching',
        'Curriculum development',
        'Doctoral supervision',
        'Postgraduate supervision',
        'Academic mentoring',
      ],
    },
    {
      title: 'Scholarly & Editorial',
      items: [
        'Journal publications',
        'Peer review',
        'Editorial boards',
        'International collaboration',
        'Conference papers',
        'Research projects',
      ],
    },
  ],
  values: [
    'Research Excellence',
    'Academic Integrity',
    'Innovation',
    'Collaboration',
    'Sustainability',
    'Mentorship',
  ],
  languages: [
    { language: 'English', proficiency: 'Excellent', code: 'EN' },
    { language: 'Telugu', proficiency: 'Excellent', code: 'TE' },
    { language: 'Hindi', proficiency: 'Beginner', code: 'HI' },
    { language: 'Amharic', proficiency: 'Learner', code: 'AM' },
  ],
  focusAreas: [
    'Water Quality',
    'Groundwater & Surface-Water Systems',
    'Climate Resilience',
    'Wastewater Treatment',
    'Pollutant Transport',
    'Environmental Monitoring',
    'Sustainable Water Access',
  ],
  futureModules: [
    'Journal Articles',
    'Conference Papers',
    'Research Projects',
    'Curriculum Development',
    'Editorial Service',
    'Peer Review',
  ],
  footerYear: new Date().getFullYear(),
}
