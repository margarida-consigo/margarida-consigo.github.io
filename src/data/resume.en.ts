import type { CvSection } from './curriculo';
// Faithful translation of the documented curriculum; not a new claim of qualifications.
export const resumeSections: CvSection[] = [
  {
    id: 'experience', order: '01', title: 'Professional experience',
    intro: 'Roles and responsibilities listed in the supplied CV.',
    entries: [{
      title: 'Care Assistant for Older Adults',
      organization: 'Lar Magnólia',
      period: '09/2017 – 05/2020',
      details: [
        'Assisted dependent and partially dependent individuals with personal hygiene, laundry and meals.',
        'Provided emotional support and companionship, helping to reduce social isolation.',
        'Administered medication, as stated in the supplied CV.',
        'Cleaned and maintained living spaces.'
      ]
    }]
  },
  {
    id: 'education', order: '02', title: 'Education',
    intro: 'Education recorded in the source document.',
    entries: [{
      title: '12th grade',
      organization: 'IEFP',
      period: '02/2016 – 01/2017'
    }]
  },
  {
    id: 'additional-training', order: '03', title: 'Additional training',
    intro: 'Courses listed in 2023.',
    entries: [
      { title: 'Doorman and Security Guard', organization: 'Centro Educacional de Lisboa', period: '04/2023 – 05/2023' },
      { title: 'E-Trainer Training', organization: 'Centro Educacional de Lisboa', period: '05/2023' },
      { title: 'Sexual Therapy', organization: 'Centro Educacional de Lisboa', period: '05/2023' }
    ]
  },
  {
    id: 'modular-training', order: '04', title: 'Modular training',
    intro: 'Modules taken from 22 September to 13 December 2021.',
    entries: [
      { title: 'Labour Law — Employment Contracts / Individual Rights', organization: 'Modular training', period: '22/09/2021 – 13/12/2021' },
      { title: 'Integrated Human Resources Management', organization: 'Modular training', period: '22/09/2021 – 13/12/2021' },
      { title: 'Company — Organisational Structure', organization: 'Modular training', period: '22/09/2021 – 13/12/2021' }
    ]
  }
];
