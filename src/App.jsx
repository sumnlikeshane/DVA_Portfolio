import { MapPin, Mail, Book, Search, Filter } from 'lucide-react'

const GitHubIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
  </svg>
)

const LinkedInIcon = ({ className }) => (
  <svg className={className} fill="currentColor" viewBox="0 0 24 24">
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
  </svg>
)

function App() {
  const skills = [
    'Python', 'SQL', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn',
    'Tableau', 'Power BI', 'Looker Studio', 'Excel', 'Google Sheets',
    'Statistics', 'Data Cleaning', 'EDA', 'Dashboarding'
  ]

  const styles = {
    container: {
      minHeight: '100vh',
      backgroundColor: '#0d1117',
      color: '#c9d1d9',
      fontFamily: 'Inter, system-ui, sans-serif',
    },
    wrapper: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '16px',
    },
    layout: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px',
    },
    sidebar: {
      width: '100%',
    },
    card: {
  backgroundColor: '#0d1117', // remove elevation
  border: '1px solid #30363d',
  borderRadius: '6px', // smaller radius
  padding: '16px', // reduce padding
},
    profileImage: {
      width: '128px',
      height: '128px',
      margin: '0 auto 16px',
      borderRadius: '50%',
      objectFit: 'cover',
      display: 'block',
    },
    textCenter: {
      textAlign: 'center',
      marginBottom: '16px',
    },
    name: {
      fontSize: '18px',
      fontWeight: '600',
      color: '#ffffff',
      marginBottom: '4px',
    },
    username: {
      fontSize: '14px',
      color: '#8b949e',
    },
    bio: {
      fontSize: '14px',
      marginBottom: '12px',
      lineHeight: '1.6',
    },
    contactButton: {
      width: '100%',
      marginBottom: '12px',
      padding: '8px 16px',
      backgroundColor: '#21262d',
      color: '#c9d1d9',
      border: '1px solid #30363d',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
    },
    contactInfo: {
      marginBottom: '12px',
    },
    contactItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      marginBottom: '12px',
      fontSize: '14px',
      color: '#8b949e',
    },
    contactLink: {
      color: '#8b949e',
      textDecoration: 'none',
    },
    skillsSection: {
      marginTop: '12px',
      paddingTop: '12px',
      borderTop: '1px solid #30363d',
    },
    skillsTitle: {
      color: '#ffffff',
      fontWeight: '600',
      marginBottom: '12px',
      fontSize: '14px',
    },
    skillsContainer: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
    },
    skillTag: {
      padding: '4px 8px',
      backgroundColor: '#161b22',
      border: '1px solid #30363d',
      borderRadius: '999px',
      fontSize: '12px',
      color: '#8b949e',
      cursor: 'pointer',
    },
    main: {
      flex: 1,
    },
    header: {
      marginBottom: '12px',
    },
    headerTop: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
      flexWrap: 'wrap',
      gap: '16px',
    },
    headerTitle: {
      fontSize: '20px',
      fontWeight: '600',
      color: '#c9d1d9',
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
    },
    searchContainer: {
      display: 'flex',
      gap: '8px',
    },
    searchWrapper: {
      position: 'relative',
    },
    searchIcon: {
      position: 'absolute',
      left: '12px',
      top: '50%',
      transform: 'translateY(-50%)',
      color: '#8b949e',
    },
    searchInput: {
      paddingLeft: '36px',
      paddingRight: '16px',
      padding: '6px 16px 6px 36px',
      backgroundColor: '#0d1117',
      border: '1px solid #30363d',
      borderRadius: '6px',
      fontSize: '14px',
      color: '#c9d1d9',
      width: '256px',
    },
    filterButton: {
      padding: '6px',
      backgroundColor: '#0d1117',
      border: '1px solid #30363d',
      borderRadius: '6px',
      cursor: 'pointer',
    },
    tabs: {
      display: 'flex',
      gap: '8px',
      borderBottom: '1px solid #30363d',
      paddingBottom: '8px',
    },
    tab: {
      padding: '4px 12px',
      fontSize: '14px',
      backgroundColor: 'transparent',
      border: 'none',
      cursor: 'pointer',
      color: '#8b949e',
    },
    tabActive: {
      color: '#c9d1d9',
      borderBottom: '2px solid #f78166',
    },
    projectCard: {
  backgroundColor: '#0d1117',
  border: '1px solid #30363d',
  borderRadius: '6px',
  padding: '16px',
},
    projectCardHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      marginBottom: '12px',
    },
    projectIcon: {
      width: '32px',
      height: '32px',
      borderRadius: '6px',
      backgroundColor: '#0d1117',
      border: '1px solid #30363d',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
    },
    projectTitle: {
      fontSize: '16px',
      fontWeight: '500',
      color: '#2f81f7',
      marginBottom: '4px',
      cursor: 'pointer',
    },
    projectStatus: {
      fontSize: '12px',
      color: '#8b949e',
      border: '1px solid #30363d',
      padding: '2px 6px',
      borderRadius: '999px',
      marginLeft: '8px',
    },
    projectDescription: {
      fontSize: '14px',
      marginBottom: '12px',
      lineHeight: '1.6',
    },
    tags: {
      display: 'flex',
      flexWrap: 'wrap',
      gap: '8px',
      marginBottom: '12px',
    },
    tag: {
      padding: '2px 8px',
      backgroundColor: '#161b22',
      border: '1px solid #30363d',
      borderRadius: '999px',
      fontSize: '12px',
      color: '#8b949e',
    },
    techStack: {
      fontSize: '12px',
      color: '#8b949e',
      marginBottom: '12px',
    },
    buttons: {
      display: 'flex',
      gap: '12px',
    },
    button: {
      padding: '8px 16px',
      borderRadius: '6px',
      fontSize: '14px',
      fontWeight: '500',
      cursor: 'pointer',
      border: 'none',
    },
    buttonPrimary: {
      backgroundColor: '#238636',
      color: '#ffffff',
    },
    buttonSecondary: {
      backgroundColor: '#21262d',
      border: '1px solid #30363d',
      color: '#c9d1d9',
    },
  }

  return (
    <div style={styles.container}>
      <div style={styles.wrapper}>
        <div style={styles.layout} className="layout">
          {/* Left Sidebar - Profile */}
          <aside style={styles.sidebar} className="sidebar">
            <div style={styles.card}>
              {/* Profile Image */}
              <img src="/image.png" alt="Shane Joseph" style={styles.profileImage} />

              {/* Name & Username */}
              <div style={styles.textCenter}>
                <h1 style={styles.name}>Shane Joseph</h1>
                <p style={styles.username}>@sumnlikeshane</p>
              </div>

              {/* Bio */}
              <p style={styles.bio}>
                Second-year Data Science student with hands-on experience in Python, SQL, and data visualisation tools including Tableau and Looker Studio. Passionate about uncovering patterns in data and communicating findings clearly through interactive dashboards.
              </p>

              {/* Contact Button */}
              <button style={styles.contactButton}>Contact / Follow</button>

              {/* Contact Info */}
              <div style={styles.contactInfo}>
                <div style={styles.contactItem}>
                  <MapPin style={{ width: 16, height: 16 }} />
                  <span>Sonipat, India</span>
                </div>
                <div style={styles.contactItem}>
                  <Mail style={{ width: 16, height: 16 }} />
                  <a href="mailto:Shane.2024@nst.rishihood.edu.in" style={styles.contactLink}>
                    Shane.2024@nst.rishihood.edu.in
                  </a>
                </div>
                <div style={styles.contactItem}>
                  <LinkedInIcon style={{ width: 16, height: 16 }} />
                  <a href="https://linkedin.com/in/shane-joseph-79381a323" target="_blank" rel="noopener noreferrer" style={styles.contactLink}>
                    linkedin.com/in/shane-joseph-79381a323
                  </a>
                </div>
                <div style={styles.contactItem}>
                  <GitHubIcon style={{ width: 16, height: 16 }} />
                  <a href="https://github.com/sumnlikeshane" target="_blank" rel="noopener noreferrer" style={styles.contactLink}>
                    github.com/sumnlikeshane
                  </a>
                </div>
              </div>

              {/* Skills */}
              <div style={styles.skillsSection}>
                <h3 style={styles.skillsTitle}>Skills</h3>
                <div style={styles.skillsContainer}>
                  {skills.map((skill) => (
                    <span key={skill} style={styles.skillTag}>{skill}</span>
                  ))}
                </div>
              </div>
            </div>
          </aside>

          {/* Right Section - Repositories */}
          <main style={styles.main}>
            {/* Header */}
            <div style={styles.header}>
              <div style={styles.headerTop}>
                <h2 style={styles.headerTitle}>
                  <Book style={{ width: 24, height: 24 }} />
                  Repositories
                </h2>
                <div style={styles.searchContainer}>
                  <div style={styles.searchWrapper}>
                    <Search style={styles.searchIcon} />
                    <input
                      type="text"
                      placeholder="Search repositories..."
                      style={styles.searchInput}
                    />
                  </div>
                  <button style={styles.filterButton}>
                    <Filter style={{ width: 16, height: 16, color: '#8b949e' }} />
                  </button>
                </div>
              </div>

              {/* Filter Tabs */}
              <div style={styles.tabs}>
                <button style={{ ...styles.tab, ...styles.tabActive }}>All</button>
                <button style={styles.tab}>Python</button>
                <button style={styles.tab}>Tableau</button>
                <button style={styles.tab}>Dashboard</button>
              </div>
            </div>

            {/* Project Card */}
            <a
              href="https://github.com/mansingh-04/SectionB_G-17_ChocolateSalesDataset"
              target="_blank"
              rel="noopener noreferrer"
              style={{ textDecoration: 'none', color: 'inherit', display: 'block' }}
            >
            <div style={{ ...styles.projectCard, cursor: 'pointer' }}>
              {/* Card Header */}
              <div style={styles.projectCardHeader}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <div style={styles.projectIcon}>
                    <Book style={{ width: 16, height: 16, color: '#8b949e' }} />
                  </div>
                  <div>
                    <h3 style={styles.projectTitle}>Chocolate Sales Analysis</h3>
                    <span style={styles.projectStatus}>Public</span>
                  </div>
                </div>
                <a
                  href="https://github.com/sumnlikeshane"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ color: '#8b949e', textDecoration: 'none' }}
                >
                  <GitHubIcon style={{ width: 20, height: 20 }} />
                </a>
              </div>

              {/* Description */}
              <p style={styles.projectDescription}>
                Analyzed over 1 million chocolate sales records across customers, stores, and product categories. Performed exploratory data analysis to uncover revenue trends, customer behavior, and loyalty patterns. Built interactive dashboards for business insights.
              </p>

              {/* Tags */}
              <div style={styles.tags}>
                <span style={styles.tag}>data-analysis</span>
                <span style={styles.tag}>tableau</span>
                <span style={styles.tag}>python</span>
                <span style={styles.tag}>dashboard</span>
              </div>

              {/* Tech Stack Label */}
              <div style={styles.techStack}>
                <span style={{ color: '#2f81f7' }}>●</span> Tableau + Python
              </div>

              {/* Key Highlights */}
              <ul style={{ fontSize: '14px', color: '#8b949e', paddingLeft: '16px', marginBottom: '12px' }}>
                <li>Processed 1M+ records</li>
                <li>Built 3 dashboards (Sales, Customer, Geography)</li>
                <li>Identified top-performing cities &amp; segments</li>
              </ul>

              {/* Action Buttons */}
              <div style={styles.buttons}>
                <button style={{ ...styles.button, ...styles.buttonPrimary }}>View Dashboard</button>
                <button style={{ ...styles.button, ...styles.buttonSecondary }}>View Code</button>
              </div>
            </div>
            </a>
          </main>
        </div>
      </div>
    </div>
  )
}

export default App
