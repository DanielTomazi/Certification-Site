export type AreaId =
  | 'back-end'
  | 'front-end'
  | 'fundamentos'
  | 'devops'
  | 'dados'
  | 'design'
  | 'produtividade';

export type TechId =
  | 'java'
  | 'spring'
  | 'maven'
  | 'python'
  | 'c'
  | 'cpp'
  | 'csharp'
  | 'php'
  | 'js'
  | 'htmlcss'
  | 'logic'
  | 'git'
  | 'linux'
  | 'cmd'
  | 'arch'
  | 'sql'
  | 'figma'
  | 'excel';

export type TrackId = 'zero' | 'java' | 'python' | 'cpp' | 'c' | 'excel';

export interface Area {
  id: AreaId;
  label: string;
  color: string;
  description: string;
}

export interface Tech {
  id: TechId;
  label: string;
  short: string;
  color: string;
}

export interface Track {
  id: TrackId;
  name: string;
  shortName: string;
  description: string;
  tech: TechId;
  skills: string[];
}

/** Curso como está cadastrado no arquivo de dados. */
export interface CourseRecord {
  title: string;
  /** Data de início, AAAA-MM-DD */
  start: string;
  /** Data de conclusão, AAAA-MM-DD */
  end: string;
  hours: number;
  area: AreaId;
  tech: TechId;
  track: TrackId | null;
}

/** Curso enriquecido, usado pela aplicação. */
export interface Course extends CourseRecord {
  slug: string;
  index: number;
  endDate: Date;
  startDate: Date;
  year: number;
  searchText: string;
}

export interface TrackSummary extends Track {
  courses: Course[];
  hours: number;
  start: string;
  end: string;
}

export interface Profile {
  name: string;
  firstName: string;
  role: string;
  headline: string;
  location: string;
  issuer: string;
  certificateUrl: string;
  links: { github: string; linkedin: string; email: string };
}
