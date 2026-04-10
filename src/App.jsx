/**
 * Main App component - defines all routes for the Gamified Learning Platform.
 * Auth and dashboard protected; backend used for login/register.
 */
import { Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import SubjectSelection from './pages/SubjectSelection'
import TopicList from './pages/TopicList'
import Quiz from './pages/Quiz'
import Result from './pages/Result'
import Rewards from './pages/Rewards'
import Leaderboard from './pages/Leaderboard'
import Progress from './pages/Progress'
import AdminAddQuestion from './pages/AdminAddQuestion'
import TeacherSupport from './pages/TeacherSupport'
import TeacherAuth from './pages/TeacherAuth'
import About from './pages/About'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="login" element={<Login />} />
        <Route path="register" element={<Register />} />
        <Route path="dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="subjects" element={<SubjectSelection />} />
        <Route path="subjects/:subjectId/topics" element={<TopicList />} />
        <Route path="quiz/:topicId" element={<Quiz />} />
        <Route path="result/:topicId" element={<Result />} />
        <Route path="rewards" element={<Rewards />} />
        <Route path="leaderboard" element={<Leaderboard />} />
        <Route path="progress" element={<Progress />} />
        <Route path="admin" element={<AdminAddQuestion />} />
        <Route path="teacher/login" element={<TeacherAuth />} />
        <Route path="teacher/chat" element={<ProtectedRoute><AdminAddQuestion /></ProtectedRoute>} />
        <Route path="support" element={<TeacherSupport />} />
        <Route path="about" element={<About />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default App
