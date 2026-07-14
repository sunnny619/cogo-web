import { Routes, Route } from 'react-router-dom';
import { MentorListPage } from './pages/MentorListPage';
import { MentorDetailPage } from './pages/MentorDetailPage';
import { ApplySchedulePage } from './pages/ApplySchedulePage';
import { ApplyMemoPage } from './pages/ApplyMemoPage';
import { ApplicationsPage } from './pages/ApplicationsPage';

export function App() {
  return (
    <div className="app-viewport">
      <Routes>
        <Route path="/" element={<MentorListPage />} />
        <Route path="/mentors/:mentorId" element={<MentorDetailPage />} />
        <Route path="/mentors/:mentorId/schedule" element={<ApplySchedulePage />} />
        <Route path="/apply/memo" element={<ApplyMemoPage />} />
        <Route path="/applications" element={<ApplicationsPage />} />
      </Routes>
    </div>
  );
}
