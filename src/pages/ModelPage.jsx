
import Sidebar from '../components/layout/Sidebar';
import TopBar from '../components/layout/TopBar';
import ModelInterface from '../components/model/ModelInterface';


export default function ModelPage() {
  return (
    <>
      <Sidebar activeTab="model" />
      <main className="main-content">
        <TopBar title="Model Configuration" />
        <div className="content-wrapper">
          <ModelInterface />
        </div>
      </main>
    </>
  );
}