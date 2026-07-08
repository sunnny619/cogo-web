import { Routes, Route } from 'react-router-dom';
import { MentorListPage } from './pages/MentorListPage';
import { MentorDetailPage } from './pages/MentorDetailPage';

export function App() {
  return (
    <div className="app-viewport">
      <Routes>
        <Route path="/" element={<MentorListPage />} />
        <Route path="/mentors/:mentorId" element={<MentorDetailPage />} />
      </Routes>
    </div>
  );
}
