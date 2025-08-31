import Layout from "../components/layout/Layout";
import BorrowerPipeline from "../components/borrower/BorrowerPipeline";
import BorrowerDetail from "../components/borrower/BorrowerDetail";
import BrokerOverview from "../components/broker/BrokerOverview";

export default function Dashboard() {
  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 p-6">
        {/* Left Panel */}
        <BorrowerPipeline />

        {/* Middle Panel */}
        <BorrowerDetail />

        {/* Right Panel */}
        <BrokerOverview />
      </div>
    </Layout>
  );
}
