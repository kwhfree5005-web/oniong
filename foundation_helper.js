/**
 * sped-map (https://kwhfree5005-web.github.io/sped-map/) 용
 * 부산광역시 학교 설립구분(공립·사립·국립) 매핑 헬퍼
 */
export async function loadFoundationMap(url = './busan_foundation_map.json') {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`설립구분 데이터 로드 실패: ${res.status}`);
  return res.json();
}

export function getSchoolFoundation(school, foundationMap) {
  if (!foundationMap) return '구분미상';
  return (
    (school?.code && foundationMap.by_code?.[school.code]) ||
    (school?.name && foundationMap.by_name?.[school.name]) ||
    '구분미상'
  );
}

export function formatSpecialClassStatus(school, foundationMap) {
  if (school?.hasSpecialClass) return '특수학급 설치';
  const found = getSchoolFoundation(school, foundationMap);
  return `특수학급 미설치 · ${found}`;
}
