# Learning Platform

Web app để học online với React, TypeScript, Ant Design.

## Run

```bash
npm install
npm run dev
```

Mở http://localhost:3000 và login:
- Email: `emilys@example.com`
- Password: `emilyspass`

## Tính năng

- Login/logout
- Danh sách khóa học (50 courses, 9/trang)
- Tìm kiếm và lọc theo level
- Xem chi tiết khóa học và bài học
- Đánh dấu hoàn thành bài học
- Theo dõi tiến độ học
- Responsive (mobile, tablet, desktop)

## Tech stack

- React 18 + TypeScript
- Vite
- Ant Design
- React Router
- Context API
- Axios
- Firebase (optional)

## Structure

```
src/
├── components/     # UI components
├── pages/          # Login, Courses, Course Detail, Lesson Detail
├── hooks/          # useAuth, useCourses, useProgress
├── contexts/       # AuthContext, ProgressContext
├── services/       # API calls
├── theme/          # Colors, typography
└── types/          # TypeScript types
```

## Scripts

```bash
npm run dev      # dev server
npm run build    # production build
npm run preview  # preview build
```

## Deploy (Vercel)


## Data

Mock data với:
- 50 courses
- 4 loại: IELTS, TOEIC, 4SKILLS, VSTEP
- 4 level: S, Pres, TC, MTC
- 5-20 lessons/course

Progress lưu trong localStorage.

## Test accounts

```
emilys@example.com / emilyspass
michaelw@example.com / michaelwpass
sophiab@example.com / sophiabpass
```

