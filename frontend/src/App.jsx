import { Navigate, Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import DashboardPage from "./pages/DashboardPage";
import RoomsPage from "./pages/RoomsPage";
import CreateRoomPage from "./pages/CreateRoomPage";
import RoomDetailsPage from "./pages/RoomDetailsPage";
import NotesPage from "./pages/NotesPage";
import QuizCenterPage from "./pages/QuizCenterPage";
import CreateQuizPage from "./pages/CreateQuizPage";
import AttemptQuizPage from "./pages/AttemptQuizPage";
import QuizResultsPage from "./pages/QuizResultsPage";
import AnalyticsPage from "./pages/AnalyticsPage";
import ProfilePage from "./pages/ProfilePage";
import RoomJoinPage from "./pages/RoomJoinPage";
import DashboardLayout from "./layouts/DashboardLayout";
import ProtectedRoute from "./components/ProtectedRoute";

const App = () => {
  return (
    <Routes>
      <Route path="/join-room/:roomId" element={<RoomJoinPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/signup" element={<SignupPage />} />
      <Route
        path="/"
        element={
          <ProtectedRoute>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardPage />} />
        <Route path="rooms" element={<RoomsPage />} />
        <Route path="rooms/create" element={<CreateRoomPage />} />
        <Route path="rooms/:id" element={<RoomDetailsPage />} />
        <Route path="notes" element={<NotesPage />} />
        <Route path="quizzes" element={<QuizCenterPage />} />
        <Route path="quizzes/create" element={<CreateQuizPage />} />
        <Route path="quizzes/attempt/:id" element={<AttemptQuizPage />} />
        <Route path="quizzes/results" element={<QuizResultsPage />} />
        <Route path="analytics" element={<AnalyticsPage />} />
        <Route path="profile" element={<ProfilePage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
};

export default App;
