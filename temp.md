# 사용자 업로드 기반 미디어 스트리밍 플랫폼 요구 명세서 v0.1

## 1. 프로젝트 개요

### 1.1 프로젝트 목적

이 프로젝트는 실제 상용 서비스를 출시하기 위한 목적이 아니라, **서비스급 구조를 연습하기 위한 개인 개발 프로젝트**이다.

사용자는 유튜브처럼 직접 영상을 업로드할 수 있고, 서비스는 업로드된 콘텐츠를 넷플릭스처럼 영화/시리즈 카드 UI로 보여준다.

추가로 쇼츠, 사진 묶음, 커뮤니티 게시판을 제공하여 미디어 플랫폼의 핵심 구조를 학습한다.

향후에는 단순 MP4 재생을 넘어 HLS 스트리밍, 썸네일 생성, 영상 메타데이터 분석, 파일 서버 분리, nginx 정적 파일 제공, Docker 배포까지 확장한다.

---

## 2. 프로젝트 한 줄 정의

사용자가 영상, 쇼츠, 사진 묶음을 업로드하고, 이를 넷플릭스풍 UI로 탐색·재생할 수 있는 미디어 플랫폼.

---

## 3. 핵심 컨셉

이 서비스는 일반 게시글 사이트가 아니다.

메인 도메인은 `게시글(Post)`이 아니라 `콘텐츠(Content)`이다.

```txt
메인 기능: 영상 / 쇼츠 / 사진 묶음 업로드 및 감상
보조 기능: 커뮤니티 게시글 작성
UI 방향: 넷플릭스풍 다크 테마, 카드형 콘텐츠 탐색
업로드 구조: 유튜브식 사용자 업로드
쇼츠 구조: 유튜브 쇼츠식 짧은 영상 피드
사진 구조: 인스타그램식 좌우 캐러셀
커뮤니티 구조: 일반 게시글 + 콘텐츠 링크
```

---

## 4. 주요 사용자

### 4.1 비회원

비회원은 콘텐츠 목록을 둘러볼 수 있다.

가능한 기능:

```txt
- 홈 화면 콘텐츠 조회
- 콘텐츠 상세 페이지 조회
- 영상 재생
- 쇼츠 피드 조회
- 사진 묶음 조회
- 커뮤니티 글 조회
```

제한되는 기능:

```txt
- 콘텐츠 업로드 불가
- 댓글 작성 불가
- 좋아요 불가
- 북마크 불가
- 커뮤니티 글 작성 불가
```

### 4.2 회원

회원은 콘텐츠를 업로드하고, 커뮤니티 활동을 할 수 있다.

가능한 기능:

```txt
- 회원가입
- 로그인
- 로그아웃
- 영상 업로드
- 쇼츠 업로드
- 사진 묶음 업로드
- 콘텐츠 수정/삭제
- 커뮤니티 글 작성
- 커뮤니티 글에 콘텐츠 링크
- 댓글 작성
- 좋아요
- 북마크
- 내 프로필 관리
```

### 4.3 관리자

관리자는 추후 확장 기능으로 둔다.

가능한 기능:

```txt
- 부적절한 콘텐츠 숨김
- 신고된 콘텐츠 확인
- 태그 관리
- 사용자 제재
- 등급 관리
```

MVP에서는 관리자 기능을 필수로 구현하지 않는다.

---

## 5. 콘텐츠 타입

서비스의 핵심 객체는 `Content`이다.

### 5.1 콘텐츠 타입

```txt
VIDEO      일반 영상
SHORT      짧은 세로 영상
PHOTO_SET  여러 장 사진 묶음
```

### 5.2 영상 카테고리

`VIDEO` 타입 내부에서 길이에 따라 분류한다.

```txt
NORMAL    일반 영상
LONGFORM  긴 영상
```

예시:

```txt
10분 영상     → type=VIDEO, videoCategory=NORMAL
1시간 영상    → type=VIDEO, videoCategory=LONGFORM
30초 세로영상 → type=SHORT
사진 20장     → type=PHOTO_SET
```

---

## 6. 기능 요구사항

## 6.1 인증 기능

### 회원가입

사용자는 이메일, 비밀번호, 닉네임으로 가입할 수 있다.

필수 입력값:

```txt
email
password
nickname
```

검증 조건:

```txt
- 이메일 형식이어야 한다.
- 이메일은 중복될 수 없다.
- 비밀번호는 암호화해서 저장한다.
- 닉네임은 중복 여부를 확인한다.
```

### 로그인

사용자는 이메일과 비밀번호로 로그인할 수 있다.

로그인 성공 시 JWT 또는 세션 기반 인증 정보를 발급한다.

### 로그아웃

사용자는 로그아웃할 수 있다.

---

## 6.2 콘텐츠 업로드 기능

회원은 다음 콘텐츠를 업로드할 수 있다.

```txt
- 일반 영상
- 긴 영상
- 쇼츠
- 사진 묶음
```

업로드 시 공통 입력값:

```txt
title
description
type
tags
ratingLevel
visibility
files
thumbnail
```

공통 검증:

```txt
- 로그인한 사용자만 업로드할 수 있다.
- 제목은 필수이다.
- 파일은 필수이다.
- 콘텐츠 타입과 파일 형식이 맞아야 한다.
- 파일 용량 제한을 초과하면 업로드할 수 없다.
- 서버에서 파일 형식, 크기, 영상 길이, 해상도를 검증한다.
```

중요 원칙:

```txt
프론트엔드 검증은 UX용이다.
실제 검증은 반드시 백엔드에서 수행한다.
```

---

## 6.3 일반 영상 업로드

일반 영상은 사용자가 업로드하는 기본 영상 콘텐츠이다.

정책:

```txt
- type=VIDEO
- videoCategory=NORMAL 또는 LONGFORM
- mp4 파일 업로드
- 썸네일 필요
- 제목, 설명, 태그, 등급 설정 가능
```

초기 MVP 기준:

```txt
- mp4 직접 재생
- nginx 정적 파일 제공
- 브라우저 video 태그 사용
```

추후 확장:

```txt
- ffmpeg로 썸네일 자동 생성
- HLS 변환
- 화질별 스트리밍
- 이어보기 기능
```

---

## 6.4 Longform 영상

긴 영상은 일반 영상 중 길이가 긴 콘텐츠이다.

분류 기준 예시:

```txt
영상 길이 10분 이상 → LONGFORM
영상 길이 10분 미만 → NORMAL
```

이 기준은 추후 변경 가능하다.

Longform 특징:

```txt
- 넷플릭스식 상세 페이지 제공
- 큰 썸네일 또는 배너 이미지 제공
- 커뮤니티 글에서 링크 가능
- 직접 커뮤니티에 첨부하지 않고, 콘텐츠 링크 방식으로 연결
```

---

## 6.5 Shorts 기능

쇼츠는 짧은 세로 영상이다.

정책:

```txt
- type=SHORT
- 영상 길이 제한: 예시 60초 이하
- 세로 비율 권장 또는 필수
- 한 콘텐츠당 영상 파일 1개
```

쇼츠 UI:

```txt
- 세로형 전체 화면 또는 카드형 피드
- 위/아래 스크롤
- 좋아요
- 댓글
- 작성자 프로필 이동
```

검증:

```txt
- 영상 길이가 제한을 넘으면 업로드 거절
- 파일 형식이 영상이 아니면 거절
- 서버에서 ffmpeg 또는 메타데이터 분석으로 길이를 확인
```

---

## 6.6 사진 묶음 기능

사용자는 여러 장의 사진을 하나의 콘텐츠로 업로드할 수 있다.

정책:

```txt
- type=PHOTO_SET
- 이미지 파일 여러 개 업로드 가능
- 사용자에게는 개수 제한이 없는 것처럼 보이게 한다.
- 내부적으로는 페이지네이션 또는 lazy loading을 사용한다.
```

UI:

```txt
- 인스타그램처럼 좌우 넘김
- 첫 번째 사진을 대표 썸네일로 사용
- 사진 순서 유지
```

기술 조건:

```txt
- media_files 테이블에 file_order 저장
- 처음에는 일부 이미지만 로딩
- 사용자가 넘기면 추가 이미지 로딩
```

API 예시:

```txt
GET /api/contents/{contentId}/media?page=0&size=10
GET /api/contents/{contentId}/media?page=1&size=10
```

---

## 6.7 홈 화면

홈 화면은 게시판 리스트가 아니라 넷플릭스식 콘텐츠 탐색 화면이어야 한다.

구성:

```txt
- Hero Banner
- 인기 콘텐츠
- 최신 업로드
- Longform 추천
- Shorts
- Photo Gallery
- 태그별 콘텐츠
- 계속 시청하기
```

콘텐츠 카드는 다음 정보를 보여준다.

```txt
thumbnail
title
uploader
duration
ratingLevel
tags
viewCount
createdAt
```

---

## 6.8 콘텐츠 상세 페이지

사용자가 콘텐츠 카드를 클릭하면 상세 페이지로 이동한다.

상세 페이지 정보:

```txt
- 제목
- 설명
- 작성자
- 태그
- 등급
- 업로드일
- 조회수
- 재생 시간
- 좋아요 수
- 댓글
- 관련 콘텐츠
```

콘텐츠 타입별 상세 화면:

```txt
VIDEO      영상 플레이어
SHORT      쇼츠 플레이어 또는 쇼츠 피드 내 상세
PHOTO_SET  사진 캐러셀
```

---

## 6.9 커뮤니티 기능

커뮤니티는 메인 기능이 아니라 보조 기능이다.

커뮤니티의 목적:

```txt
- 일반 글 작성
- 영상 후기
- 질문
- 토론
- 공지
- 업로드한 콘텐츠 홍보
```

커뮤니티 글은 콘텐츠를 링크할 수 있다.

예시:

```txt
커뮤니티 글 제목:
이번에 올린 긴 영상 편집 후기

linkedContentId:
123번 Longform 영상
```

커뮤니티 글 하단에는 연결된 콘텐츠 카드가 표시된다.

정책:

```txt
- 긴 영상은 커뮤니티에 직접 업로드하지 않는다.
- Longform 콘텐츠로 업로드한 뒤 커뮤니티 글에서 링크한다.
- 커뮤니티 직접 첨부는 작은 이미지나 짧은 영상 정도만 허용한다.
```

커뮤니티 직접 첨부 제한 예시:

```txt
이미지 최대 10장
짧은 영상 최대 100MB
영상 길이 최대 60초
```

---

## 6.10 태그 기능

콘텐츠에는 태그를 붙일 수 있다.

태그 예시:

```txt
게임
여행
공부
운동
음악
일상
강의
브이로그
```

요구사항:

```txt
- 콘텐츠에 여러 태그를 붙일 수 있다.
- 태그별 콘텐츠 목록을 조회할 수 있다.
- 홈 화면에서 태그별 추천 섹션을 만들 수 있다.
```

---

## 6.11 등급 기능

콘텐츠에는 등급을 설정할 수 있다.

등급 예시:

```txt
ALL
12
15
18
```

MVP에서는 사용자가 직접 선택한다.

추후 확장:

```txt
- 관리자 검수
- 신고 기반 제한
- 연령 인증
```

---

## 6.12 댓글 기능

댓글은 콘텐츠와 커뮤니티 글 모두에 달 수 있다.

구조:

```txt
댓글 대상:
- CONTENT
- COMMUNITY_POST
```

요구사항:

```txt
- 로그인한 사용자만 댓글 작성 가능
- 본인 댓글만 수정/삭제 가능
- 콘텐츠 작성자는 댓글을 숨김 처리할 수 있음
```

MVP에서는 대댓글은 제외한다.

---

## 6.13 좋아요 / 북마크

회원은 콘텐츠에 좋아요와 북마크를 할 수 있다.

MVP 필수 여부:

```txt
좋아요: 1차 또는 2차
북마크: 2차
```

---

## 6.14 조회수

콘텐츠 재생 또는 상세 페이지 진입 시 조회수를 증가시킨다.

MVP에서는 단순 증가 방식으로 구현한다.

추후 개선:

```txt
- 같은 사용자 중복 조회 제한
- IP 기준 중복 조회 제한
- 일정 시간 내 중복 조회 제한
```

---

# 7. 비기능 요구사항

## 7.1 보안

필수 보안 요구사항:

```txt
- 비밀번호는 반드시 해시 처리한다.
- 업로드 권한은 로그인 사용자에게만 허용한다.
- 콘텐츠 수정/삭제는 작성자만 가능하다.
- 관리자 기능은 관리자 권한만 가능하다.
- 프론트에서 보낸 userId를 신뢰하지 않는다.
- 인증된 사용자 정보는 서버의 인증 객체에서 가져온다.
```

위험한 코드 예시:

```txt
request.userId를 그대로 작성자로 저장하면 안 된다.
```

올바른 방식:

```txt
현재 로그인한 사용자 ID를 서버 인증 정보에서 가져와 작성자로 저장한다.
```

---

## 7.2 파일 업로드 보안

파일 업로드는 위험한 기능이므로 반드시 검증한다.

검증 항목:

```txt
- 파일 확장자
- MIME 타입
- 파일 크기
- 영상 길이
- 이미지 크기
- 저장 경로 조작 여부
```

주의사항:

```txt
- 원본 파일명을 그대로 저장 경로에 사용하지 않는다.
- 파일명은 UUID 기반으로 변환한다.
- DB에는 파일 경로와 메타데이터만 저장한다.
- 실제 파일은 디스크 또는 외부 스토리지에 저장한다.
```

---

## 7.3 성능

MVP 성능 목표:

```txt
- 홈 화면 콘텐츠 목록은 페이지네이션 처리
- 사진 묶음은 lazy loading
- 영상 파일은 nginx가 직접 제공
- 백엔드는 파일 경로와 메타데이터만 관리
```

추후 성능 개선:

```txt
- 썸네일 캐싱
- HLS 스트리밍
- CDN 구조 학습
- Redis 캐싱
- 조회수 비동기 처리
```

---

## 7.4 유지보수성

코드는 도메인별로 나눈다.

백엔드 예시:

```txt
domain/user
domain/content
domain/media
domain/tag
domain/community
domain/comment
global/security
global/exception
global/file
```

프론트엔드 예시:

```txt
app/
components/
features/
lib/
types/
```

원칙:

```txt
- Content와 CommunityPost를 섞지 않는다.
- 파일 저장 로직은 별도 서비스로 분리한다.
- 인증/인가 로직은 공통 처리한다.
- DTO와 Entity를 분리한다.
```

---

## 7.5 테스트

MVP에서 최소한 다음 테스트를 작성한다.

```txt
회원가입 테스트
로그인 테스트
콘텐츠 업로드 테스트
작성자만 삭제 가능 테스트
쇼츠 길이 제한 테스트
사진 순서 저장 테스트
커뮤니티 글에 콘텐츠 링크 테스트
```

---

# 8. 기술 스택

## 8.1 프론트엔드

```txt
Next.js
TypeScript
Tailwind CSS
```

UI 방향:

```txt
Netflix-inspired dark theme
black / dark gray / red accent
card rail layout
hero banner
responsive layout
```

## 8.2 백엔드

```txt
Spring Boot
Spring Security
JPA
PostgreSQL
```

## 8.3 파일 처리

```txt
local file storage
nginx static file serving
ffmpeg
```

## 8.4 개발 / 배포 연습

```txt
Docker
Docker Compose
nginx reverse proxy
Ubuntu Server
```

---

# 9. 데이터베이스 초안

## 9.1 users

```txt
id
email
password
nickname
profile_image_url
role
created_at
updated_at
```

## 9.2 contents

```txt
id
user_id
type
video_category
title
description
rating_level
thumbnail_url
duration_seconds
visibility
view_count
created_at
updated_at
```

## 9.3 media_files

```txt
id
content_id
file_type
file_url
original_filename
stored_filename
file_order
width
height
duration_seconds
size_bytes
created_at
```

## 9.4 tags

```txt
id
name
created_at
```

## 9.5 content_tags

```txt
content_id
tag_id
```

## 9.6 community_posts

```txt
id
user_id
title
body
category
linked_content_id
created_at
updated_at
```

## 9.7 comments

```txt
id
target_type
target_id
user_id
body
created_at
updated_at
```

## 9.8 likes

```txt
id
user_id
target_type
target_id
created_at
```

## 9.9 bookmarks

```txt
id
user_id
content_id
created_at
```

---

# 10. API 초안

## 10.1 인증

```txt
POST /api/auth/signup
POST /api/auth/login
POST /api/auth/logout
GET  /api/me
```

## 10.2 콘텐츠

```txt
GET    /api/contents
GET    /api/contents/{contentId}
POST   /api/contents/videos
POST   /api/contents/shorts
POST   /api/contents/photos
PATCH  /api/contents/{contentId}
DELETE /api/contents/{contentId}
```

## 10.3 미디어 파일

```txt
POST /api/contents/{contentId}/media
GET  /api/contents/{contentId}/media
```

## 10.4 영상

```txt
GET /api/videos
GET /api/videos/longform
```

## 10.5 쇼츠

```txt
GET /api/shorts/feed
GET /api/shorts/{contentId}
```

## 10.6 사진

```txt
GET /api/photos/feed
GET /api/photos/{contentId}
```

## 10.7 커뮤니티

```txt
GET    /api/community/posts
GET    /api/community/posts/{postId}
POST   /api/community/posts
PATCH  /api/community/posts/{postId}
DELETE /api/community/posts/{postId}
POST   /api/community/posts/{postId}/link-content
```

## 10.8 태그

```txt
GET  /api/tags
POST /api/tags
GET  /api/tags/{tagName}/contents
```

## 10.9 댓글

```txt
GET    /api/comments?targetType=CONTENT&targetId=1
POST   /api/comments
PATCH  /api/comments/{commentId}
DELETE /api/comments/{commentId}
```

## 10.10 좋아요 / 북마크

```txt
POST   /api/likes
DELETE /api/likes

POST   /api/bookmarks
DELETE /api/bookmarks
GET    /api/me/bookmarks
```

---

# 11. 화면 요구사항

## 11.1 홈

```txt
경로: /

구성:
- Hero Banner
- 인기 콘텐츠
- 최신 콘텐츠
- Longform
- Shorts
- Photo Gallery
- 태그별 콘텐츠
```

## 11.2 콘텐츠 상세

```txt
경로: /contents/[contentId]

구성:
- 플레이어 또는 사진 캐러셀
- 제목
- 설명
- 작성자
- 태그
- 등급
- 댓글
- 관련 콘텐츠
```

## 11.3 쇼츠

```txt
경로: /shorts

구성:
- 세로 영상 피드
- 좋아요
- 댓글
- 작성자 정보
```

## 11.4 업로드

```txt
경로: /upload

구성:
- 콘텐츠 타입 선택
- 파일 업로드
- 제목
- 설명
- 태그
- 등급
- 공개 여부
```

## 11.5 커뮤니티

```txt
경로: /community

구성:
- 게시글 목록
- 게시글 작성
- 연결된 콘텐츠 카드
```

## 11.6 마이페이지

```txt
경로: /me

구성:
- 내 프로필
- 내가 올린 콘텐츠
- 내가 쓴 커뮤니티 글
- 북마크
```

---

# 12. 개발 단계

## 12.1 Phase 1: MVP

목표:

```txt
서비스의 핵심 흐름 완성
```

구현 범위:

```txt
- 회원가입
- 로그인
- 영상 업로드
- 사진 묶음 업로드
- 쇼츠 업로드
- 콘텐츠 목록 조회
- 콘텐츠 상세 조회
- mp4 재생
- 사진 캐러셀
- 넷플릭스식 홈 UI
- 태그
- 등급
```

완료 기준:

```txt
사용자가 로그인해서 콘텐츠를 업로드하고,
홈 화면에서 콘텐츠를 보고,
클릭해서 영상 또는 사진을 볼 수 있어야 한다.
```

---

## 12.2 Phase 2: 커뮤니티 연동

목표:

```txt
커뮤니티와 콘텐츠를 연결한다.
```

구현 범위:

```txt
- 커뮤니티 게시글 작성
- 커뮤니티 게시글 목록
- 커뮤니티 게시글 상세
- 게시글에 콘텐츠 링크
- 댓글
- 좋아요
```

완료 기준:

```txt
사용자가 자신이 올린 Longform, Shorts, Photo 콘텐츠를 커뮤니티 글에 연결할 수 있어야 한다.
```

---

## 12.3 Phase 3: 파일 처리 고도화

목표:

```txt
미디어 플랫폼다운 파일 처리 구조를 학습한다.
```

구현 범위:

```txt
- ffmpeg로 영상 길이 확인
- ffmpeg로 썸네일 생성
- 이미지 메타데이터 저장
- 업로드 파일 검증 강화
- nginx 정적 파일 제공
```

완료 기준:

```txt
업로드한 영상의 길이와 썸네일이 자동으로 저장되어야 한다.
```

---

## 12.4 Phase 4: 스트리밍 학습

목표:

```txt
단순 mp4 재생에서 HLS 스트리밍 구조로 확장한다.
```

구현 범위:

```txt
- ffmpeg로 HLS 변환
- m3u8 생성
- ts segment 생성
- hls.js로 프론트 재생
- 영상 품질별 디렉터리 구조 실험
```

예상 구조:

```txt
/media/videos/{contentId}/master.m3u8
/media/videos/{contentId}/720p/segment001.ts
/media/videos/{contentId}/720p/segment002.ts
/media/videos/{contentId}/480p/segment001.ts
```

완료 기준:

```txt
브라우저에서 HLS 플레이어로 영상을 재생할 수 있어야 한다.
```

---

## 12.5 Phase 5: 서비스급 개선

목표:

```txt
실제 서비스에 가까운 구조를 연습한다.
```

구현 범위:

```txt
- Docker Compose 구성
- nginx reverse proxy
- PostgreSQL volume 관리
- 백엔드 로그 관리
- 에러 응답 통일
- 테스트 코드 추가
- 관리자 검수 기능
- 신고 기능
- 검색 기능
```

---

# 13. 파일 저장 정책

## 13.1 기본 원칙

```txt
DB에는 파일 자체를 저장하지 않는다.
DB에는 파일 경로와 메타데이터만 저장한다.
실제 파일은 디스크 또는 스토리지에 저장한다.
```

## 13.2 저장 경로 예시

```txt
/storage/
  videos/
    original/
    hls/
  images/
    original/
    resized/
  thumbnails/
```

## 13.3 파일명 정책

```txt
원본 파일명은 DB에 참고용으로 저장한다.
실제 저장 파일명은 UUID 기반으로 생성한다.
```

예시:

```txt
originalFilename = my-video.mp4
storedFilename = 550e8400-e29b-41d4-a716-446655440000.mp4
```

---

# 14. 중요한 설계 원칙

## 14.1 Content 중심 설계

이 프로젝트의 중심은 게시글이 아니라 콘텐츠다.

```txt
좋은 설계:
User → Content → MediaFile

나쁜 설계:
User → Post → Video
```

커뮤니티는 보조 기능이다.

```txt
CommunityPost → linkedContent
```

---

## 14.2 프론트 요청값을 신뢰하지 않는다

특히 다음 값은 프론트에서 온 값을 그대로 믿으면 안 된다.

```txt
userId
role
viewCount
createdAt
fileUrl
```

서버에서 직접 결정해야 하는 값:

```txt
작성자 ID
권한
파일 저장 경로
조회수
생성일
수정일
```

---

## 14.3 처음부터 너무 크게 만들지 않는다

초기 목표는 넷플릭스급 스트리밍 서비스가 아니다.

초기 목표:

```txt
업로드 → 저장 → 목록 조회 → 상세 조회 → 재생
```

이 흐름을 먼저 완성한다.

---

# 15. MVP 우선순위

## 반드시 구현

```txt
회원가입
로그인
콘텐츠 업로드
영상 재생
사진 캐러셀
콘텐츠 목록
콘텐츠 상세
태그
등급
내 콘텐츠 삭제
```

## 가능하면 구현

```txt
커뮤니티 글
콘텐츠 링크
댓글
좋아요
조회수
```

## 나중에 구현

```txt
HLS 스트리밍
추천 알고리즘
팔로우
알림
신고
관리자 페이지
CDN
Redis
검색 엔진
```

---

# 16. 나중에 공부할 수 있는 핵심 주제

이 프로젝트로 다음 주제를 학습할 수 있다.

```txt
Next.js App Router
Spring Boot REST API
Spring Security
JWT 인증
PostgreSQL 설계
JPA 관계 매핑
파일 업로드
nginx 정적 파일 제공
Docker Compose
ffmpeg
영상 메타데이터 추출
썸네일 생성
HLS 스트리밍
권한 처리
테스트 코드
서비스급 예외 처리
```

---

# 17. 최종 목표

최종적으로 이 프로젝트는 다음 흐름이 가능해야 한다.

```txt
1. 사용자가 회원가입/로그인한다.
2. 영상을 업로드한다.
3. 서버가 영상 정보를 검증하고 저장한다.
4. 홈 화면에 넷플릭스식 카드로 콘텐츠가 표시된다.
5. 사용자가 콘텐츠를 클릭한다.
6. 영상이 재생된다.
7. 사용자는 쇼츠와 사진 묶음도 볼 수 있다.
8. 커뮤니티 글에서 콘텐츠를 링크할 수 있다.
9. 추후 HLS 스트리밍으로 확장한다.
```

---

# 18. 프로젝트 정체성

이 프로젝트는 단순 클론 코딩이 아니다.

```txt
유튜브의 업로드 구조
넷플릭스의 탐색 UI
쇼츠의 짧은 영상 경험
인스타그램의 사진 캐러셀
커뮤니티의 게시글 기능
```

을 조합한 **미디어 플랫폼 설계 연습 프로젝트**이다.

실제 운영 목적은 아니지만, 구조는 실제 서비스처럼 잡는다.

---

# 19. 제일 중요한 한 문장

```txt
Post 중심이 아니라 Content 중심으로 설계한다.
```

이 원칙을 지키면 나중에 커뮤니티, 쇼츠, 사진, 스트리밍까지 붙여도 구조가 덜 꼬인다.