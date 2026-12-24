import { Injectable } from '@angular/core';
import { AREAS, COURSES, PROFILE, TECH, TRACKS } from '../data/catalog.data';
import { AreaId, Course, TechId, TrackId, TrackSummary } from '../models/catalog.models';
import { parseIsoDate } from '../utils/format';
import { normalize, slugify } from '../utils/text';

export interface Aggregate<K extends string> {
  id: K;
  hours: number;
  count: number;
}

export interface YearSummary {
  year: number;
  courses: Course[];
  hours: number;
  techs: Aggregate<TechId>[];
  areas: Aggregate<AreaId>[];
  tracksCompleted: TrackSummary[];
}

export interface CumulativePoint {
  date: Date;
  iso: string;
  hours: number;
  total: number;
  course: Course;
}

function aggregate<K extends string>(list: Course[], key: (c: Course) => K): Aggregate<K>[] {
  const map = new Map<K, Aggregate<K>>();
  for (const c of list) {
    const k = key(c);
    const cur = map.get(k) ?? { id: k, hours: 0, count: 0 };
    cur.hours += c.hours;
    cur.count += 1;
    map.set(k, cur);
  }
  return [...map.values()].sort((a, b) => b.hours - a.hours || b.count - a.count);
}

/**
 * Catálogo somente leitura: enriquece os dados brutos e expõe agregações
 * prontas para as páginas e gráficos. Tudo é calculado uma única vez.
 */
@Injectable({ providedIn: 'root' })
export class CatalogService {
  readonly profile = PROFILE;
  readonly areas = AREAS;
  readonly tech = TECH;

  readonly courses: Course[] = this.buildCourses();

  /** Cursos em ordem cronológica de conclusão. */
  readonly chronological = [...this.courses].sort(
    (a, b) => a.end.localeCompare(b.end) || a.start.localeCompare(b.start) || a.index - b.index,
  );

  readonly tracks: TrackSummary[] = TRACKS.map((t) => {
    const courses = this.courses
      .filter((c) => c.track === t.id)
      .sort((a, b) => a.end.localeCompare(b.end) || a.start.localeCompare(b.start));
    return {
      ...t,
      courses,
      hours: courses.reduce((s, c) => s + c.hours, 0),
      start: courses.map((c) => c.start).sort()[0],
      end: courses.map((c) => c.end).sort().at(-1)!,
    };
  }).sort((a, b) => b.hours - a.hours);

  readonly totalHours = this.courses.reduce((s, c) => s + c.hours, 0);
  readonly firstDate = this.courses.map((c) => c.start).sort()[0];
  readonly lastDate = this.courses.map((c) => c.end).sort().at(-1)!;
  readonly standaloneCount = this.courses.filter((c) => !c.track).length;

  readonly byTech = aggregate(this.courses, (c) => c.tech);
  readonly byArea = aggregate(this.courses, (c) => c.area);
  readonly years: YearSummary[] = this.buildYears();
  readonly cumulative: CumulativePoint[] = this.buildCumulative();

  /** Mês (AAAA-MM) com mais horas concluídas. */
  readonly peakMonth = (() => {
    const map = new Map<string, number>();
    for (const c of this.courses) map.set(c.end.slice(0, 7), (map.get(c.end.slice(0, 7)) ?? 0) + c.hours);
    const [month, hours] = [...map.entries()].sort((a, b) => b[1] - a[1])[0];
    return { month, hours };
  })();

  readonly longestCourse = [...this.courses].sort((a, b) => b.hours - a.hours)[0];

  private readonly bySlug = new Map(this.courses.map((c) => [c.slug, c]));
  private readonly trackById = new Map(this.tracks.map((t) => [t.id, t]));

  course(slug: string): Course | undefined {
    return this.bySlug.get(slug);
  }

  track(id: string): TrackSummary | undefined {
    return this.trackById.get(id as TrackId);
  }

  /** Cursos relacionados: mesma trilha, depois mesma tecnologia, depois mesma área. */
  related(course: Course, limit = 4): Course[] {
    const score = (c: Course) =>
      (course.track && c.track === course.track ? 4 : 0) +
      (c.tech === course.tech ? 2 : 0) +
      (c.area === course.area ? 1 : 0);
    return this.courses
      .filter((c) => c.slug !== course.slug && score(c) > 0)
      .sort((a, b) => score(b) - score(a) || b.end.localeCompare(a.end))
      .slice(0, limit);
  }

  /** Vizinhos em ordem cronológica de conclusão. */
  neighbors(course: Course): { prev?: Course; next?: Course } {
    const sorted = this.chronological;
    const i = sorted.findIndex((c) => c.slug === course.slug);
    return { prev: sorted[i - 1], next: sorted[i + 1] };
  }

  private buildCourses(): Course[] {
    const used = new Set<string>();
    return COURSES.map((c, index) => {
      let slug = slugify(c.title);
      while (used.has(slug)) slug += '-2';
      used.add(slug);
      const endDate = parseIsoDate(c.end);
      const track = c.track ? TRACKS.find((t) => t.id === c.track) : undefined;
      return {
        ...c,
        slug,
        index,
        endDate,
        startDate: parseIsoDate(c.start),
        year: endDate.getFullYear(),
        searchText: normalize(
          [c.title, TECH[c.tech].label, AREAS[c.area].label, track?.name ?? 'avulso'].join(' '),
        ),
      };
    });
  }

  private buildYears(): YearSummary[] {
    const years = [...new Set(this.courses.map((c) => c.year))].sort();
    return years.map((year) => {
      const courses = this.courses
        .filter((c) => c.year === year)
        .sort((a, b) => a.end.localeCompare(b.end));
      return {
        year,
        courses,
        hours: courses.reduce((s, c) => s + c.hours, 0),
        techs: aggregate(courses, (c) => c.tech),
        areas: aggregate(courses, (c) => c.area),
        tracksCompleted: this.tracks
          .filter((t) => parseIsoDate(t.end).getFullYear() === year)
          .sort((a, b) => a.end.localeCompare(b.end)),
      };
    });
  }

  private buildCumulative(): CumulativePoint[] {
    let total = 0;
    return this.chronological.map((course) => {
      total += course.hours;
      return { date: course.endDate, iso: course.end, hours: course.hours, total, course };
    });
  }
}
