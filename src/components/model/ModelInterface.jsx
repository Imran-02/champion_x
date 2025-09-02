import { useState } from 'react';
import DataInputSection from './DataInputSection';

import ResultsSection from './ResultsSection';

export default function ModelInterface() {
  const [activeSection, setActiveSection] = useState(1);
  
  return (
    <div className="model-container">
      <div className="stepper">
        {/* Stepper code from previous example */}
      </div>
      
      <div className="model-sections">
        {activeSection === 1 && <DataInputSection setActiveSection={setActiveSection} />}
        {/* {activeSection === 2 && <ModelConfigSection setActiveSection={setActiveSection} />} */}
        {activeSection === 3 && <ResultsSection setActiveSection={setActiveSection} />}
      </div>
    </div>
  );
}