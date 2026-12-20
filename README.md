# 부산광역시 학교 설립구분 매핑 파일 (sped-map용)

- `busan_foundation_map.json`: 현행 부산 639개교(공립 510, 사립 125, 국립 4 / 폐교 32개교 제외) 설립구분 매핑 데이터 (`by_code`, `by_name`, `schools`)
- `foundation_helper.js`: `fetch()`로 JSON을 불러와 `code` -> `name` 순으로 설립구분을 매핑하는 ES 모듈 헬퍼

## 사용 예시
```javascript
import { loadFoundationMap, formatSpecialClassStatus } from './foundation_helper.js';

const foundationMap = await loadFoundationMap('./busan_foundation_map.json');
const label = formatSpecialClassStatus(school, foundationMap);
```
