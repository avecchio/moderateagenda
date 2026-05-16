import './App.css';
import { useState } from 'react';

const issues = [
  {
    id: 1,
    title: 'Remote Work',
    description: 'Should companies embrace remote work as a permanent option?',
    leftSide: {
      position: 'Pro-Remote Work',
      points: [
        'Increases employee flexibility and work-life balance',
        'Reduces commute time and environmental impact',
        'Expands talent pool beyond geographic constraints',
        'Employees report higher productivity in familiar environments'
      ]
    },
    rightSide: {
      position: 'Office-First',
      points: [
        'In-person collaboration drives innovation and team bonding',
        'Easier to mentor and train new employees',
        'Reduces distractions in home environments',
        'Maintains company culture and spontaneous idea sharing'
      ]
    }
  },
  {
    id: 2,
    title: 'Artificial Intelligence Regulation',
    description: 'How should governments regulate AI development?',
    leftSide: {
      position: 'Pro-Innovation',
      points: [
        'Heavy regulation stifles technological progress',
        'Market competition and transparency naturally drive standards',
        'Risk of regulatory capture by large corporations',
        'Fast iteration enables safety improvements'
      ]
    },
    rightSide: {
      position: 'Pro-Regulation',
      points: [
        'AI poses significant risks requiring preventive oversight',
        'Regulations protect workers from job displacement',
        'Data privacy and security need legal frameworks',
        'Society needs guardrails before problems become widespread'
      ]
    }
  },
  {
    id: 3,
    title: 'Public Transportation Funding',
    description: 'Should governments invest heavily in public transit?',
    leftSide: {
      position: 'Pro-Investment',
      points: [
        'Reduces traffic congestion and air pollution',
        'Benefits lower-income populations without cars',
        'Long-term economic returns through reduced healthcare costs',
        'Creates jobs in construction and operations'
      ]
    },
    rightSide: {
      position: 'Market-Driven',
      points: [
        'Private sector can deliver services more efficiently',
        'Government transit often runs at a loss',
        'Car-sharing and ride-hailing offer flexible alternatives',
        'Funding should prioritize roads and existing infrastructure'
      ]
    }
  },
  {
    id: 4,
    title: 'Universal Basic Income',
    description: 'Should governments provide unconditional cash payments to citizens?',
    leftSide: {
      position: 'Pro-UBI',
      points: [
        'Provides economic security and reduces poverty',
        'Simplifies welfare bureaucracy',
        'Enables people to pursue education and entrepreneurship',
        'Decreases stress-related health issues'
      ]
    },
    rightSide: {
      position: 'Against-UBI',
      points: [
        'Extremely expensive and unsustainable at scale',
        'May cause inflation and reduce work incentives',
        'Targeted assistance is more efficient',
        'Better to invest in job creation and training'
      ]
    }
  }
];

function IssueCard({ issue }) {
  const [selectedSide, setSelectedSide] = useState(null);

  return (
    <div className="issue-card">
      <h2>{issue.title}</h2>
      <p className="issue-description">{issue.description}</p>
      
      <div className="sides-container">
        <div className={`side left-side ${selectedSide === 'left' ? 'selected' : ''}`}
             onClick={() => setSelectedSide(selectedSide === 'left' ? null : 'left')}>
          <h3>{issue.leftSide.position}</h3>
          <ul>
            {issue.leftSide.points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>

        <div className="divider"></div>

        <div className={`side right-side ${selectedSide === 'right' ? 'selected' : ''}`}
             onClick={() => setSelectedSide(selectedSide === 'right' ? null : 'right')}>
          <h3>{issue.rightSide.position}</h3>
          <ul>
            {issue.rightSide.points.map((point, idx) => (
              <li key={idx}>{point}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <h1>⚖️ Moderate Agenda</h1>
          <p>Exploring both sides of important issues</p>
        </div>
      </header>

      <main className="main-content">
        <div className="intro">
          <p>
            Understanding different perspectives is key to thoughtful decision-making. 
            Explore various issues and learn the best arguments from multiple viewpoints.
          </p>
        </div>

        <div className="issues-grid">
          {issues.map(issue => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </div>
      </main>

      <footer className="footer">
        <p>Moderate Agenda © 2026 | Promoting balanced dialogue and understanding</p>
      </footer>
    </div>
  );
}

export default App;
