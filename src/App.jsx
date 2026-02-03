import { useState } from 'react'
import './App.css'

// Icons as SVG components
const Icons = {
  Sidebar: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <line x1="9" y1="3" x2="9" y2="21" />
    </svg>
  ),
  Search: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="11" cy="11" r="8" />
      <line x1="21" y1="21" x2="16.65" y2="16.65" />
    </svg>
  ),
  File: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
      <polyline points="14 2 14 8 20 8" />
    </svg>
  ),
  Star: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  ),
  Settings: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <circle cx="12" cy="12" r="3" />
      <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z" />
    </svg>
  ),
  Plus: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="5" x2="12" y2="19" />
      <line x1="5" y1="12" x2="19" y2="12" />
    </svg>
  ),
  Upload: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="17 8 12 3 7 8" />
      <line x1="12" y1="3" x2="12" y2="15" />
    </svg>
  ),
  Mic: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  ),
  Send: () => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="22" y1="2" x2="11" y2="13" />
      <polygon points="22 2 15 22 11 13 2 9 22 2" />
    </svg>
  ),
  Check: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  ),
  ChevronDown: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  ),
  X: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="6" x2="6" y2="18" />
      <line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  ),
  ArrowRight: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="5" y1="12" x2="19" y2="12" />
      <polyline points="12 5 19 12 12 19" />
    </svg>
  ),
  Copy: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
    </svg>
  ),
  Location: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
      <circle cx="12" cy="10" r="3" />
    </svg>
  ),
  Calendar: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
      <line x1="16" y1="2" x2="16" y2="6" />
      <line x1="8" y1="2" x2="8" y2="6" />
      <line x1="3" y1="10" x2="21" y2="10" />
    </svg>
  ),
  Sparkle: () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0L14.59 9.41L24 12L14.59 14.59L12 24L9.41 14.59L0 12L9.41 9.41L12 0Z" />
    </svg>
  ),
  BarChart: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="18" y1="20" x2="18" y2="10" />
      <line x1="12" y1="20" x2="12" y2="4" />
      <line x1="6" y1="20" x2="6" y2="14" />
    </svg>
  ),
  GraduationCap: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
      <path d="M6 12v5c0 2 2 3 6 3s6-1 6-3v-5" />
    </svg>
  ),
  Building: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="4" y="2" width="16" height="20" rx="2" ry="2" />
      <path d="M9 22v-4h6v4" />
      <line x1="8" y1="6" x2="8" y2="6" />
      <line x1="16" y1="6" x2="16" y2="6" />
      <line x1="8" y1="10" x2="8" y2="10" />
      <line x1="16" y1="10" x2="16" y2="10" />
      <line x1="8" y1="14" x2="8" y2="14" />
      <line x1="16" y1="14" x2="16" y2="14" />
    </svg>
  ),
  DollarSign: () => (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  )
}

// Mock data
const mockJobs = [
  {
    id: 1,
    title: 'UI/UX Designer',
    company: 'GOOGLE',
    tags: ['Senior Level, Executive', 'full time'],
    salary: '$140K/yr - $200K/yr',
    location: 'San Francisco, CA',
    date: 'Jan 20, 2024',
    matchScore: 90,
    logo: 'Gemini'
  },
  {
    id: 2,
    title: 'UI/UX Designer',
    company: 'GOOGLE',
    tags: ['Senior Level, Executive', 'full time'],
    salary: '$140K/yr - $200K/yr',
    location: 'San Francisco, CA',
    date: 'Jan 20, 2024',
    matchScore: 90,
    logo: 'Gemini'
  },
  {
    id: 3,
    title: 'UI/UX Designer',
    company: 'GOOGLE',
    tags: ['Senior Level, Executive', 'full time'],
    salary: '$140K/yr - $200K/yr',
    location: 'San Francisco, CA',
    date: 'Jan 20, 2024',
    matchScore: 90,
    logo: 'Gemini'
  }
]

const searchHistory = [
  'Quis ipsum suspendisse',
  'Ut tristique et egestas quis ipsu...',
  'Sed viverra tellus inhac',
  'Eros in cursus turpis massa',
  'Dictum at tempor commodo ulla...',
  'Morbi tristique senectus et'
]

const suggestions = [
  { title: 'title text', desc: 'your job requirementsyour job requirements ......' },
  { title: 'title text', desc: 'your job requirementsyour job requirements ......' },
  { title: 'title text', desc: 'your job requirementsyour job requirements ......' },
  { title: 'title text', desc: 'your job requirementsyour job requirements ......' }
]

function App() {
  const [view, setView] = useState('home') // 'home' | 'chat'
  const [searchText, setSearchText] = useState('')
  const [activeFilters, setActiveFilters] = useState(['Location', 'Salary'])
  const [showJobPanel, setShowJobPanel] = useState(false)
  const [sortBy, setSortBy] = useState('score')
  const [panelFilters, setPanelFilters] = useState(['Working Years', 'Salary'])
  const [messages, setMessages] = useState([])

  const handleSearch = () => {
    if (!searchText.trim()) return

    const userMessage = {
      type: 'user',
      text: `Search for: ${searchText}`
    }

    const aiMessage = {
      type: 'ai',
      text: 'UX Design is a crucial role in creating user-friendly interfaces. Would you like me to help you find some UX Designer positions?',
      followUp: {
        text: `We have found 1810 positions for you based on the following requirements. You can adjust the search requirements anytime to see more options.`,
        tags: ['Senior Level', 'Ux Designer']
      }
    }

    setMessages([userMessage, aiMessage])
    setView('chat')
    setShowJobPanel(true)
  }

  const toggleFilter = (filter) => {
    if (activeFilters.includes(filter)) {
      setActiveFilters(activeFilters.filter(f => f !== filter))
    } else {
      setActiveFilters([...activeFilters, filter])
    }
  }

  const togglePanelFilter = (filter) => {
    if (panelFilters.includes(filter)) {
      setPanelFilters(panelFilters.filter(f => f !== filter))
    } else {
      setPanelFilters([...panelFilters, filter])
    }
  }

  // Sidebar Component
  const Sidebar = () => (
    <div className="sidebar">
      <div className="logo">
        <div className="logo-icon">J</div>
        <span className="logo-text">JobMate</span>
        <Icons.Sidebar style={{ marginLeft: 'auto', color: '#999', cursor: 'pointer' }} />
      </div>

      <button className="new-search-btn" onClick={() => { setView('home'); setMessages([]); setShowJobPanel(false); setSearchText(''); }}>
        <Icons.Plus />
        <span>Start new search</span>
      </button>

      <ul className="nav-menu">
        <li className={`nav-item ${view === 'home' || view === 'chat' ? 'active' : ''}`}>
          <Icons.Search />
          <span>Search</span>
        </li>
        <li className="nav-item">
          <Icons.File />
          <span>Resume</span>
        </li>
        <li className="nav-item">
          <Icons.Star />
          <span>Star</span>
        </li>
        <li className="nav-item">
          <Icons.Settings />
          <span>Setting</span>
        </li>
      </ul>

      <div className="history-section">
        <div className="history-header">
          <span className="history-title">HISTORY</span>
          <span className="history-clear">CLEAR</span>
        </div>
        <ul className="history-list">
          {searchHistory.map((item, index) => (
            <li key={index} className="history-item">{item}</li>
          ))}
        </ul>
      </div>

      <div className="user-profile">
        <div className="user-avatar"></div>
        <span className="user-name">Nick name</span>
      </div>
    </div>
  )

  // Home View
  const HomeView = () => (
    <div className="home-view">
      <div className="home-logo">
        <div className="home-logo-inner"></div>
      </div>
      <h1 className="home-title">
        <span className="blue">Job Search, </span>
        <span className="purple">Opened</span>
      </h1>

      <div className="search-box">
        <div className="search-input-wrapper">
          <textarea
            className="search-textarea"
            placeholder="Enter your job requirements, including job title, salary and location"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault()
                handleSearch()
              }
            }}
            rows={1}
          />
          <div className="search-actions">
            <button className="icon-btn mic-btn">
              <Icons.Mic />
            </button>
            <button className="icon-btn send-btn" onClick={handleSearch}>
              <Icons.Send />
            </button>
          </div>
        </div>
        <div className="search-bottom">
          <button className="upload-btn">
            <Icons.Upload />
            Upload Resume
          </button>
          <div className="filter-tags">
            {['Job Title', 'Location', 'Salary'].map(filter => (
              <button
                key={filter}
                className={`filter-tag ${activeFilters.includes(filter) ? 'active' : ''}`}
                onClick={() => toggleFilter(filter)}
              >
                <Icons.Check />
                {filter}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="suggestion-cards">
        {suggestions.map((item, index) => (
          <div key={index} className="suggestion-card" onClick={() => { setSearchText(item.title); }}>
            <div className="suggestion-card-header">
              <span className="suggestion-icon"><Icons.Sparkle /></span>
              <span className="suggestion-title">{item.title}</span>
            </div>
            <p className="suggestion-desc">{item.desc}</p>
          </div>
        ))}
      </div>
    </div>
  )

  // Chat View
  const ChatView = () => (
    <div className="chat-view">
      <div className="chat-main">
        <div className="chat-messages">
          {messages.map((msg, index) => (
            <div key={index} className="message">
              <div className="message-header">
                {msg.type === 'user' ? (
                  <>
                    <div className="message-avatar"></div>
                    <span className="message-name">Nickname</span>
                  </>
                ) : (
                  <>
                    <div className="message-avatar ai">J</div>
                    <span className="message-name">Lingxi</span>
                  </>
                )}
              </div>
              <div className="message-content">
                {msg.type === 'user' ? (
                  <p className="user-message-text">{msg.text}</p>
                ) : (
                  <>
                    <div className="ai-message-box">
                      <p className="ai-message-text">{msg.text}</p>
                    </div>
                    {msg.followUp && (
                      <>
                        <div className="message" style={{ marginTop: 16 }}>
                          <div className="message-header">
                            <div className="message-avatar"></div>
                            <span className="message-name">Nickname</span>
                          </div>
                          <div className="message-content">
                            <p className="user-message-text">$140K yr - $200K yr, The location is expected to be San Francisco, CA</p>
                          </div>
                        </div>
                        <div className="message" style={{ marginTop: 16 }}>
                          <div className="message-header">
                            <div className="message-avatar ai">J</div>
                            <span className="message-name">Lingxi</span>
                          </div>
                          <div className="message-content">
                            <div className="ai-message-box">
                              <p className="ai-message-text">{msg.followUp.text}</p>
                              <div className="ai-message-tags">
                                {msg.followUp.tags.map((tag, i) => (
                                  <span key={i} className="ai-tag">{tag}</span>
                                ))}
                              </div>
                              <div className="ai-message-footer">
                                <span className="results-link" onClick={() => setShowJobPanel(true)}>
                                  Results <Icons.ArrowRight />
                                </span>
                                <button className="copy-btn"><Icons.Copy /></button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </>
                )}
              </div>
            </div>
          ))}
        </div>

        <div className="chat-input-wrapper">
          <div className="search-input-wrapper">
            <textarea
              className="search-textarea"
              placeholder="Enter your job requirements, including job title, salary and location"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              rows={1}
            />
            <div className="search-actions">
              <button className="icon-btn mic-btn">
                <Icons.Mic />
              </button>
              <button className="icon-btn send-btn" onClick={handleSearch}>
                <Icons.Send />
              </button>
            </div>
          </div>
          <div className="search-bottom">
            <button className="upload-btn">
              <Icons.Upload />
              Upload Resume
            </button>
          </div>
        </div>
      </div>

      {showJobPanel && <JobPanel />}
    </div>
  )

  // Job Panel
  const JobPanel = () => (
    <div className="job-panel">
      <div className="job-panel-header">
        <button className="job-panel-close" onClick={() => setShowJobPanel(false)}>
          <Icons.X />
        </button>
        <span className="job-panel-title">Job listings</span>
        <div style={{ width: 20 }}></div>
      </div>

      <div className="job-panel-content">
        <div className="sort-tabs">
          <button
            className={`sort-tab ${sortBy === 'score' ? 'active' : ''}`}
            onClick={() => setSortBy('score')}
          >
            High Score
          </button>
          <button
            className={`sort-tab ${sortBy === 'new' ? 'active' : ''}`}
            onClick={() => setSortBy('new')}
          >
            New
          </button>
        </div>

        <div className="panel-filters">
          <button
            className={`panel-filter ${panelFilters.includes('Working Years') ? 'active' : ''}`}
            onClick={() => togglePanelFilter('Working Years')}
          >
            <Icons.BarChart />
            Working Years
            {panelFilters.includes('Working Years') ? <Icons.X /> : <Icons.ChevronDown />}
          </button>
          <button
            className={`panel-filter ${panelFilters.includes('Education') ? 'active' : ''}`}
            onClick={() => togglePanelFilter('Education')}
          >
            <Icons.GraduationCap />
            Education
            <Icons.ChevronDown />
          </button>
          <button
            className={`panel-filter ${panelFilters.includes('Location') ? 'active' : ''}`}
            onClick={() => togglePanelFilter('Location')}
          >
            <Icons.Location />
            Location
            <Icons.ChevronDown />
          </button>
          <button
            className={`panel-filter ${panelFilters.includes('Company Scale') ? 'active' : ''}`}
            onClick={() => togglePanelFilter('Company Scale')}
          >
            <Icons.Building />
            Company Scale
            <Icons.ChevronDown />
          </button>
          <button
            className={`panel-filter ${panelFilters.includes('Salary') ? 'active' : ''}`}
            onClick={() => togglePanelFilter('Salary')}
          >
            <Icons.DollarSign />
            Salary
            {panelFilters.includes('Salary') ? <Icons.X /> : <Icons.ChevronDown />}
          </button>
          <span className="clear-filters" onClick={() => setPanelFilters([])}>Clear Filters</span>
        </div>

        <div className="empty-state">No positions match the filters.</div>
        <div className="recommended-title">Recommended positions for you.</div>

        {mockJobs.map(job => (
          <div key={job.id} className="job-card">
            <div className="job-card-header">
              <span className="job-card-title">{job.title}</span>
              <span className="job-card-score">match score: {job.matchScore}%</span>
            </div>
            <div className="job-card-company">{job.company}</div>
            <div className="job-card-tags">
              {job.tags.map((tag, i) => (
                <span key={i} className="job-card-tag">{tag}</span>
              ))}
            </div>
            <div className="job-card-salary">{job.salary}</div>
            <div className="job-card-meta">
              <span><Icons.Location /> {job.location}</span>
              <span><Icons.Calendar /> {job.date}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )

  return (
    <div className="app-layout">
      <Sidebar />
      <div className="main-content">
        {view === 'home' && <HomeView />}
        {view === 'chat' && <ChatView />}
      </div>
    </div>
  )
}

export default App
