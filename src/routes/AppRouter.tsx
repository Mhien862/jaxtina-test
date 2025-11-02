import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from 'antd';
import { Header } from '@/components/Header';
import { Login } from '@/pages/Auth/Login';
import { CoursesList } from '@/pages/Courses/CoursesList';
import { CourseDetail } from '@/pages/Courses/CourseDetail';
import { LessonDetail } from '@/pages/Courses/LessonDetail';
import { NotFound } from '@/pages/NotFound';
import { ProtectedRoute } from './ProtectedRoute';
import { ROUTES } from '@/lib/constants';

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        {/* Public Routes */}
        <Route path={ROUTES.LOGIN} element={<Login />} />

        {/* Protected Routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <Layout style={{ minHeight: '100vh' }}>
                <Header />
                <Routes>
                  <Route path="/" element={<Navigate to={ROUTES.COURSES} replace />} />
                  <Route path={ROUTES.COURSES} element={<CoursesList />} />
                  <Route path="/courses/:id" element={<CourseDetail />} />
                  <Route
                    path="/courses/:courseId/lessons/:lessonId"
                    element={<LessonDetail />}
                  />
                  <Route path={ROUTES.NOT_FOUND} element={<NotFound />} />
                </Routes>
              </Layout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

