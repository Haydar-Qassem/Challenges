import React from "react";
import PathConstants from "./pathConstants";
import ProtectedRoute from "./ProtectedRoute";

const HomePage = React.lazy(() => import("../pages/home"));
const ProfilePage = React.lazy(() => import("../pages/profile"));
const InteractiveMap = React.lazy(() => import("../pages/interactive-map"));
const Stopwatch = React.lazy(() => import("../pages/stopwatch"));
const TrafficLight = React.lazy(() => import("../pages/traffic-light"));
const Countdown = React.lazy(() => import("../pages/countdown"));
const Pomodoro = React.lazy(() => import("../pages/Pomodoro"));
const CSSDrawing = React.lazy(() => import("../pages/css-drawing"));

const routes = [
  { path: PathConstants.HOME, element: <HomePage /> },
  { path: PathConstants.CHALLENGES.Challenge_1, element: <CSSDrawing /> },
  { path: PathConstants.CHALLENGES.Challenge_2, element: <TrafficLight /> },
  { path: PathConstants.CHALLENGES.Challenge_3, element: <Stopwatch /> },
  { path: PathConstants.CHALLENGES.Challenge_4, element: <InteractiveMap /> },
  { path: PathConstants.CHALLENGES.POMODORO, element: <Pomodoro /> },
  { path: PathConstants.CHALLENGES.COUNTDOWN, element: <Countdown /> },

  {
    path: PathConstants.PROFILE,
    element: (
      <ProtectedRoute>
        <ProfilePage />
      </ProtectedRoute>
    ),
  },
];

export default routes;
