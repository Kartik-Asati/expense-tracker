import { ExpenseProvider } from "../Context/ExpenseContext";
import DashboardLayout from "../Layout/DashboardLayout";
import Dashboard from "../components/Dashboard";

const Index = () => {
  return (
    <ExpenseProvider>
      <DashboardLayout>
        <Dashboard />
      </DashboardLayout>
    </ExpenseProvider>
  );
};

export default Index;
