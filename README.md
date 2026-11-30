# 윤선재의 포트폴리오

GitHub Pages로 호스팅되는 정적 사이트 + Supabase(글 저장, 관리자 로그인).

| 파일 | 역할 |
|---|---|
| `index.html` | 포트폴리오 메인 (운영 사이트 소개, 최근 글) |
| `blog.html?c=career / leadership / car` | 블로그 3개 목록 |
| `post.html?id=...` | 글 보기 |
| `login.html`, `admin.html` | 관리자 로그인, 글 쓰기·수정·삭제 |
| `privacy.html` | 개인정보처리방침 (애드센스 심사용) |
| `assets/config.js` | 사이트 이름, Supabase 키, 애드센스 ID, 카테고리 설정 |
| `assets/style.css` | 디자인 (`--hue` 하나로 전체 색 변경) |
| `supabase/` | 데이터베이스 구조와 초기 글 (기록용) |

## 관리자 추가
Supabase 대시보드 → Authentication → Users → Add user 로 계정을 만든 뒤, SQL Editor에서:

```sql
insert into public.admins (user_id)
select id from auth.users where email = '관리자이메일';
```
