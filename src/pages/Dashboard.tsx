
import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import DashboardPreview from '../components/dashboard/DashboardPreview';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow py-16 bg-forex-light">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h1 className="text-3xl md:text-4xl font-bold mb-4">Client Portal Dashboard</h1>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Manage your trading accounts, monitor positions, and access advanced trading tools all in one place.
            </p>
          </div>
          
          <DashboardPreview />
          
          <div className="mt-16 text-center">
            <p className="text-gray-600 mb-6">
              This is a preview of our client portal. To access the full functionality, please create an account.
            </p>
            <a href="#" className="btn-primary">Open an Account</a>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Dashboard;
