import { Routes, Route } from "react-router-dom";
import ProtectedRoutes from "../routes/ProtectedRoutes";
import Login from "../pages/login/Login";

import Onboarding from "../pages/onboarding/Onboarding";
import CreateAccount from "../pages/signup/CreateAccount";
import NyscDetails from "../pages/signup/NyscDetails";
import SetProfile from "../pages/signup/SetProfile";
import UploadLetter from "../pages/signup/UploadLetter";
import Review from "../pages/signup/Review";
import AllSet from "../pages/signup/AllSet";

import BudgetEstimator from "../features/budget/BudgetEstimator";
import Dashboard from "../features/dashboard/Dashboard";

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<Onboarding />} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<CreateAccount />} />

      <Route path="/nysc-details" element={<NyscDetails />} />
      <Route path="/set-profile" element={<SetProfile />} />
      <Route path="/upload-letter" element={<UploadLetter />} />
      <Route path="/review" element={<Review />} />
      <Route path="/all-set" element={<AllSet />} />

      {/* Protected Routes that requires Authentication */}
      <Route element={<ProtectedRoutes />}>
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/budgetEstimator" element={<BudgetEstimator />} />
      </Route>
    </Routes>
  );
}

export default AppRoutes;
