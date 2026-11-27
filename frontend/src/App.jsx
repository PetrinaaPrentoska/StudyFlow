import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { AuthProvider } from "./context/Context";

import ProtectedRoute from "./components/ProtectedRoute";
import GuestRoute from "./components/GuestRoute";
import MainLayout from "./components/MainLayout";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Subjects from "./pages/Subjects";
import SubjectDetails from "./pages/SubjectDetails";
import Tasks from "./pages/Tasks";
import Materials from "./pages/Materials";
import Statistics from "./pages/Statistics";
import Admin from "./pages/Admin";
import Profile from "./pages/Profile";
import AddSubject from "./pages/AddSubject";
import AddTask from "./pages/AddTask";
import AddMaterial from "./pages/AddMaterial";
import Books from "./pages/Books";
import Search from "./pages/Search";
import EditSubject from "./pages/EditSubject";
import EditTask from "./pages/EditTask";
import EditMaterial from "./pages/EditMaterial";
import TaskComments from "./pages/TaskComments";
import Home from "./pages/Home";

function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />

          {/* Страници за гости */}
          <Route element={<GuestRoute />}>
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
          </Route>

          {/* Страници за најавени корисници */}
          <Route element={<ProtectedRoute />}>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/subjects" element={<Subjects />} />
              <Route path="/subjects/new" element={<AddSubject />} />
              <Route path="/subjects/:id/edit" element={<EditSubject />} />
              <Route path="/subjects/:id" element={<SubjectDetails />} />
              <Route path="/tasks" element={<Tasks />} />
              <Route path="/tasks/new" element={<AddTask />} />
              <Route path="/tasks/:id/edit" element={<EditTask />} />
              <Route path="/tasks/:id/comments" element={<TaskComments />} />
              <Route path="/materials" element={<Materials />} />
              <Route path="/materials/new" element={<AddMaterial />} />
              <Route path="/materials/:id/edit" element={<EditMaterial />} />
              <Route path="/books" element={<Books />} />
              <Route path="/search" element={<Search />} />
              <Route path="/statistics" element={<Statistics />} />
              <Route path="/profile" element={<Profile />} />

              {/* Страница само за администратор */}
              <Route element={<ProtectedRoute adminOnly />}>
                <Route path="/admin" element={<Admin />} />
              </Route>
            </Route>
          </Route>

          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}

export default App;
