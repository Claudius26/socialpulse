import { lazy, Suspense } from "react";
import { createBrowserRouter } from "react-router";
import { PageSkeleton } from "../Skeleton";

// Eager: the shells, route guards, and the public entry pages (landing/auth),
// so the very first paint never waits on a lazy chunk.
import Layout from "../Layout";
import ProtectedRoute from "../ProtectedRoute";
import Landing from "../../pages/Landing";
import Login from "../../pages/Login";
import Register from "../../pages/Register";

// Lazy: everything else loads only when its route is visited — this keeps the
// initial bundle small so login/landing load fast.
const ForgotPassword = lazy(() => import("../../pages/ForgotPassword"));
const VerifyEmail = lazy(() => import("../../pages/VerifyEmail"));
const Terms = lazy(() => import("../../pages/Terms"));
const Privacy = lazy(() => import("../../pages/Privacy"));
const RefundPolicy = lazy(() => import("../../pages/RefundPolicy"));
const Dashboard = lazy(() => import("../../pages/Dashboard"));
const Deposits = lazy(() => import("../../pages/Deposits"));
const DepositConfirm = lazy(() => import("../../pages/DepositConfirm"));
const DepositSuccess = lazy(() => import("../../pages/DepositSuccess"));
const Faq = lazy(() => import("../../pages/Faq"));
const TransactionsHistory = lazy(() => import("../../pages/TransactionsHistory"));
const DepositCallback = lazy(() => import("../../pages/DepositCallback"));
const DepositFailed = lazy(() => import("../../pages/DepositFailed"));
const DepositPending = lazy(() => import("../../pages/DepositPending"));
const Profile = lazy(() => import("../../pages/Profile"));
const ChangePassword = lazy(() => import("../../pages/ChangePassword"));
const ExploreBoosts = lazy(() => import("../../pages/ExploreBoosts"));
const Support = lazy(() => import("../../pages/Support"));
const Boost = lazy(() => import("../../pages/Boost"));
const BoostHistory = lazy(() => import("../../pages/BoostHistory"));
const VirtualNumbers = lazy(() => import("../../pages/VirtualNumber"));
const Esim = lazy(() => import("../../pages/Esim"));
const RentNumber = lazy(() => import("../../pages/RentNumber"));
const NumberHistory = lazy(() => import("../../pages/NumberHistory"));
const UsaNumbers = lazy(() => import("../../pages/UsaNumbers"));
const Developer = lazy(() => import("../../pages/Developer"));
const ApiDocs = lazy(() => import("../../pages/ApiDocs"));
const ReportIssue = lazy(() => import("../../pages/ReportIssue"));
const Notifications = lazy(() => import("../../pages/Notifications"));
const HowToUse = lazy(() => import("../../pages/HowToUse"));
const ReferEarn = lazy(() => import("../../pages/ReferEarn"));

const PageFallback = () => <PageSkeleton />;

const s = (el) => <Suspense fallback={<PageFallback />}>{el}</Suspense>;
const authed = (el) => <ProtectedRoute>{s(el)}</ProtectedRoute>;

// Customer site only. The super-admin and referral-admin consoles are separate
// apps (their own deploys), so no /admin or /panel routes live here.
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Landing /> },
      { path: "/dashboard", element: authed(<Dashboard />) },
      { path: "/deposits", element: authed(<Deposits />) },
      { path: "/deposit/confirm", element: authed(<DepositConfirm />) },
      { path: "/deposit/success", element: s(<DepositSuccess />) },
      { path: "/faq", element: s(<Faq />) },
      { path: "/how-to-use", element: s(<HowToUse />) },
      { path: "/transactions", element: authed(<TransactionsHistory />) },
      { path: "/deposit/callback", element: s(<DepositCallback />) },
      { path: "/deposit/failed", element: s(<DepositFailed />) },
      { path: "/deposit/pending", element: s(<DepositPending />) },
      { path: "/profile", element: authed(<Profile />) },
      { path: "/refer", element: authed(<ReferEarn />) },
      { path: "/change-password", element: authed(<ChangePassword />) },
      { path: "/explore_boost", element: authed(<ExploreBoosts />) },
      { path: "/support", element: s(<Support />) },
      { path: "/terms", element: s(<Terms />) },
      { path: "/privacy", element: s(<Privacy />) },
      { path: "/refund-policy", element: s(<RefundPolicy />) },
      { path: "/boost", element: authed(<Boost />) },
      { path: "/boost_history", element: authed(<BoostHistory />) },
      { path: "/usa_numbers", element: authed(<UsaNumbers />) },
      { path: "/virtual_numbers", element: authed(<VirtualNumbers />) },
      { path: "/esim", element: authed(<Esim />) },
      { path: "/rent_number", element: authed(<RentNumber />) },
      { path: "/number_history", element: authed(<NumberHistory />) },
      { path: "/report-issue", element: authed(<ReportIssue />) },
      { path: "/developer", element: authed(<Developer />) },
      { path: "/notifications", element: authed(<Notifications />) },
    ],
  },
  { path: "/register", element: <Register /> },
  { path: "/login", element: <Login /> },
  { path: "/forgot-password", element: s(<ForgotPassword />) },
  { path: "/verify-email", element: s(<VerifyEmail />) },
  { path: "/account/api_docs", element: authed(<ApiDocs />) },
]);

export default router;
