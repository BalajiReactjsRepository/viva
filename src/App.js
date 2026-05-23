import { Navigate, Route, Routes } from "react-router-dom";
import { Suspense, lazy } from "react";
import "./App.css";
const PublicRoute = lazy(() => import("./Routes/PublicRoute"));
const PrivateRoute = lazy(() => import("./Routes/PrivateRoute"));
const MainLayout = lazy(() => import("./Layouts/MainLayout"));
const Login = lazy(() => import("./Modules/Authentication"));
const Dashboard = lazy(() => import("./Modules/Dashboard"));
const UpcomingStreams = lazy(() => import("./Modules/UpcomingStreams"));
const Library = lazy(() => import("./Modules/Library"));
const StreamDetails = lazy(() => import("./Modules/StreamDetails"));
const EditStreaming = lazy(() => import("./Modules/EditStreaming"));
const Profile = lazy(() => import("./Modules/Profile"));
const VideoStreaming = lazy(() => import("./Modules/VideoStreaming"));

function App() {
  return (
    <Suspense
      fallback={
        <p className='d-flex justify-content-center align-items-center text-light vh-100'>
          Loading
        </p>
      }
    >
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path='/login' element={<Login />} />
        </Route>
        <Route
          element={
            // <PrivateRoute>
              <MainLayout />
            // </PrivateRoute>
          }
        >
          <Route index element={<Navigate to='/dashboard' />} />
          <Route path='/dashboard' element={<Dashboard />} />
          <Route path='/upcoming-streams' element={<UpcomingStreams />} />
          <Route path='/library' element={<Library />} />
          <Route path='/stream-details/:id' element={<StreamDetails />} />
          <Route path='/edit-stream/:id' element={<EditStreaming />} />
          <Route path='/profile' element={<Profile />} />
          <Route path='/video-streaming/:id' element={<VideoStreaming />} />
        </Route>
      </Routes>
    </Suspense>
  );
}

export default App;
