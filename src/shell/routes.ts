export type MainSection = 'home' | 'school' | 'final';
export type CourseSlug = 'overview' | 'apcalc' | 'physics' | 'business';

export interface OsRoute {
  section: MainSection;
  course: CourseSlug;
  subRoute: string;
}

export function parseOsHash(hashStr: string): OsRoute {
  const cleaned = hashStr.replace(/^#\/?/, '').trim();
  if (!cleaned) {
    return { section: 'home', course: 'overview', subRoute: '' };
  }

  const parts = cleaned.split('/').filter(Boolean);
  const first = parts[0];

  if (first === 'school' || first === 'final') {
    const second = parts[1];
    if (second === 'apcalc' || second === 'physics' || second === 'business') {
      return {
        section: first,
        course: second,
        subRoute: parts.slice(2).join('/'),
      };
    }
    return { section: first, course: 'overview', subRoute: '' };
  }

  return { section: 'home', course: 'overview', subRoute: '' };
}

export function buildOsHash(route: OsRoute): string {
  if (route.section === 'home') return '#/';
  if (route.course === 'overview') return `#/${route.section}`;
  if (!route.subRoute || route.subRoute === 'overview') {
    return `#/${route.section}/${route.course}`;
  }
  return `#/${route.section}/${route.course}/${route.subRoute}`;
}

export function parsePhysicsProblemId(subRoute: string): number | null {
  const m = subRoute.match(/^problem-(\d+)$/);
  if (!m) return null;
  const n = parseInt(m[1], 10);
  return n >= 1 && n <= 10 ? n : null;
}
