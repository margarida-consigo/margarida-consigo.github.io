// Fonte única do percurso transcrito do currículo fornecido para o website.
// Não incluir contactos pessoais nem acrescentar experiências não documentadas.
export interface CvEntry {
  title: string;
  organization: string;
  period: string;
  details?: string[];
}
export interface CvSection {
  id: string;
  order: string;
  title: string;
  intro: string;
  entries: CvEntry[];
}
export const cvSections: CvSection[] = [
  {
    id: 'experiencia', order: '01', title: 'Experiência profissional',
    intro: 'Funções e responsabilidades descritas no currículo.',
    entries: [{
      title: 'Auxiliar de Idosos',
      organization: 'Lar Magnólia',
      period: '09/2017 – 05/2020',
      details: [
        'Cuidados a pessoas dependentes e semidependentes, incluindo higiene, tratamento da roupa e apoio à alimentação.',
        'Acompanhamento emocional e companhia, com atenção ao isolamento social.',
        'Administração de medicamentos, conforme descrita no currículo apresentado.',
        'Higienização dos espaços.'
      ]
    }]
  },
  {
    id: 'escolaridade', order: '02', title: 'Escolaridade',
    intro: 'Percurso escolar indicado no documento original.',
    entries: [{
      title: '12.º ano',
      organization: 'IEFP',
      period: '02/2016 – 01/2017'
    }]
  },
  {
    id: 'formacao-complementar', order: '03', title: 'Formação complementar',
    intro: 'Formações registadas em 2023.',
    entries: [
      { title: 'Porteiro e Vigia', organization: 'Centro Educacional de Lisboa', period: '04/2023 – 05/2023' },
      { title: 'Formação de E-Formadores', organization: 'Centro Educacional de Lisboa', period: '05/2023' },
      { title: 'Terapia Sexual', organization: 'Centro Educacional de Lisboa', period: '05/2023' }
    ]
  },
  {
    id: 'formacao-modular', order: '04', title: 'Formação modular',
    intro: 'Módulos com período comum de 22/09/2021 a 13/12/2021.',
    entries: [
      { title: 'Legislação Laboral — Contrato de Trabalho/Direitos Individuais', organization: 'Formação modular', period: '22/09/2021 – 13/12/2021' },
      { title: 'Gestão Integrada de Recursos Humanos', organization: 'Formação modular', period: '22/09/2021 – 13/12/2021' },
      { title: 'Empresa — Estrutura Organizacional', organization: 'Formação modular', period: '22/09/2021 – 13/12/2021' }
    ]
  }
];
