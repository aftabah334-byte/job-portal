import React, { useState, useEffect } from "react";
import "./App.css";

// Translations
const t = {
  en: { heroTitle: "Find Your Dream Job in Pakistan 🇵🇰", heroSub: "Advanced filtering, match scores, and verified companies to match your career goals.", searchPlaceholder: "Search jobs, skills, or companies...", jobs: "Jobs", companies: "Companies", salaries: "Salaries", tips: "Tips 💡", postJob: "Post Job", applications: "Applications", saved: "Saved", profile: "Profile 👤", resume: "Resume 📄", admin: "Admin ⚙️", resultsFound: "jobs found" },
  ur: { heroTitle: "Pakistan Mein Apni Dream Job Talash Karein 🇵🇰", heroSub: "Behtareen filters aur verified companies ke sath apne career ko aage barhayein.", searchPlaceholder: "Naukriyan, skills, ya companies talash karein...", jobs: "Naukriyan", companies: "Companiyan", salaries: "Tankhwah", tips: "Mashware 💡", postJob: "Job Lagayein", applications: "Darkhwastain", saved: "Mehfooz", profile: "Profile 👤", resume: "CV / Resume 📄", admin: "Admin ⚙️", resultsFound: "naukriyan mili hain" }
};

const ALL_JOBS = [
  { id: 1, title: "Frontend Developer", category: "Web Dev", company: "TechCorp Pakistan", companyId: 1, location: "Karachi", type: "Full Time", salary: 75000, salaryDisplay: "60,000 - 90,000 PKR", skills: ["React.js", "JavaScript", "CSS"], posted: "2 days ago", description: "We are looking for a skilled Frontend Developer to join our growing team.", rating: 4.5, reviews: 128, urgent: true },
  { id: 2, title: "React Native Developer", category: "Mobile Dev", company: "AppStudio", companyId: 2, location: "Remote", type: "Full Time", salary: 85000, salaryDisplay: "70,000 - 100,000 PKR", skills: ["React Native", "Expo", "JavaScript"], posted: "1 day ago", description: "Build cross-platform mobile apps using React Native and Expo.", rating: 4.2, reviews: 89, urgent: false },
  { id: 3, title: "Junior Web Developer", category: "Web Dev", company: "Digital Agency PK", companyId: 3, location: "Karachi", type: "Part Time", salary: 50000, salaryDisplay: "40,000 - 60,000 PKR", skills: ["HTML", "CSS", "JavaScript"], posted: "3 days ago", description: "Create and maintain websites for our clients.", rating: 3.8, reviews: 45, urgent: false },
  { id: 4, title: "Python Developer", category: "Backend Dev", company: "DataSoft", companyId: 4, location: "Remote", type: "Full Time", salary: 100000, salaryDisplay: "80,000 - 120,000 PKR", skills: ["Python", "MySQL", "REST APIs"], posted: "5 hours ago", description: "Work on data processing and backend systems.", rating: 4.7, reviews: 203, urgent: true },
  { id: 5, title: "IT Specialist", category: "Government", company: "Local Govt Dept", companyId: 0, location: "Jacobabad", type: "Full Time", salary: 90000, salaryDisplay: "80,000 - 100,000 PKR", skills: ["Networking", "Hardware", "Excel", "MS Word"], posted: "1 week ago", description: "Managing local government IT infrastructure and documentation.", rating: 4.0, reviews: 12, urgent: false },
];

const COMPANIES = [
  { id: 1, name: "TechCorp Pakistan", industry: "Software Development", size: "50-200 employees", location: "Karachi", founded: 2015, about: "Leading software house building world-class solutions.", logo: "🏢", rating: 4.5, jobs: 1, verified: true },
  { id: 2, name: "AppStudio", industry: "Mobile Development", size: "10-50 employees", location: "Remote", founded: 2018, about: "Specializes in React Native mobile apps.", logo: "📱", rating: 4.2, jobs: 1 },
  { id: 3, name: "Digital Agency PK", industry: "Digital Marketing", size: "20-80 employees", location: "Karachi", founded: 2012, about: "Full-service digital agency.", logo: "🎨", rating: 3.8, jobs: 1 },
  { id: 4, name: "DataSoft", industry: "Data Analytics", size: "100-500 employees", location: "Remote", founded: 2010, about: "Providing data engineering solutions.", logo: "📊", rating: 4.7, jobs: 1, verified: true }
];

const SALARY_DATA = [
  { role: "Junior Dev", min: 40000, avg: 55000, max: 70000 },
  { role: "Frontend Dev", min: 60000, avg: 80000, max: 100000 },
  { role: "Backend Dev", min: 65000, avg: 90000, max: 120000 },
  { role: "React Native", min: 70000, avg: 95000, max: 125000 },
  { role: "DevOps", min: 90000, avg: 130000, max: 170000 },
];

const INTERVIEW_TIPS = [
  { id: 1, title: "Research the Company", content: "Always check the company's recent projects, tech stack, and culture before the interview." },
  { id: 2, title: "Master the Basics", content: "For frontend roles, ensure your HTML, CSS, and JS fundamentals are strong." },
  { id: 3, title: "STAR Method", content: "Answer behavioral questions using Situation, Task, Action, and Result." },
  { id: 4, title: "Ask Questions", content: "At the end of the interview, ask about the team structure or challenges." }
];

const TRACKER_STEPS = ["Applied", "Reviewed", "Interview", "Decision"];

// ---> YEH FUNCTION MISSING THA JISKI WAJAH SE ERROR AYA THA <---
function StarRating({ rating }) {
  return (
    <span className="stars">
      {[1,2,3,4,5].map(i => (
        <span key={i} style={{ color: i <= Math.round(rating) ? "#f59e0b" : "#d1d5db" }}>★</span>
      ))}
      <span className="rating-num">{rating}</span>
    </span>
  );
}

export default function App() {
  const [page, setPage] = useState("home");
  const [lang, setLang] = useState("en"); 
  const [loading, setLoading] = useState(false); 
  const [menuOpen, setMenuOpen] = useState(false); 
  const [jobs, setJobs] = useState(ALL_JOBS);
  const [selectedJob, setSelectedJob] = useState(null);
  const [selectedCompany, setSelectedCompany] = useState(null);
  
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem("darkMode") === "true");

  const [userProfile, setUserProfile] = useState({
    name: "Aftab Ahmed",
    email: "aftab.ahmed@email.com",
    phone: "+92 300 1234567",
    bio: "Passionate software engineering student and Aspiring Frontend Developer.",
  });
  const [userSkills, setUserSkills] = useState(["HTML", "Python", "React.js"]);

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [categoryFilter, setCategoryFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [minSalaryFilter, setMinSalaryFilter] = useState(0); 
  const [sortBy, setSortBy] = useState("newest");
  
  const [applications, setApplications] = useState([]);
  const [savedJobs, setSavedJobs] = useState([]);
  const [form, setForm] = useState({ name: "", email: "", phone: "", cover: "", resume: null });
  const [applied, setApplied] = useState([]);
  const [postForm, setPostForm] = useState({ title: "", company: "", location: "", category: "Web Dev", type: "Full Time", salary: "", skills: "", description: "", urgent: false });
  const [toast, setToast] = useState("");
  const [notifications, setNotifications] = useState([{ id: 1, msg: "Welcome to JobPortal PK PRO!", time: "Just now", read: false }]);
  const [showNotifs, setShowNotifs] = useState(false);
  const [skillInput, setSkillInput] = useState("");
  const [alertEmail, setAlertEmail] = useState("");
  const [alertSuccess, setAlertSuccess] = useState(""); 
  const [companyReviews, setCompanyReviews] = useState({ 1: [{ id: 1, user: "Habib", rating: 5, comment: "Great learning environment." }] });
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });

  useEffect(() => {
    document.body.className = darkMode ? "dark" : "";
    localStorage.setItem("darkMode", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (page === "detail") setForm(prev => ({ ...prev, name: userProfile.name, email: userProfile.email, phone: userProfile.phone }));
  }, [page, userProfile]);

  const navigateTo = (newPage) => {
    setLoading(true); setPage(newPage); setMenuOpen(false);
    setTimeout(() => setLoading(false), 500); 
  };

  const showToast = (msg) => { setToast(msg); setTimeout(() => setToast(""), 3000); };
  const markAllRead = () => setNotifications(notifications.map(n => ({ ...n, read: true })));

  const getMatchScore = (jobSkills) => {
    if (!jobSkills || jobSkills.length === 0) return 0;
    const matched = jobSkills.filter(s => userSkills.some(us => us.toLowerCase() === s.toLowerCase())).length;
    return Math.round((matched / jobSkills.length) * 100);
  };

  let filteredJobs = jobs.filter((j) => {
    const searchTerm = search.toLowerCase().trim();
    const matchSearch = searchTerm === "" || j.title.toLowerCase().includes(searchTerm) || j.company.toLowerCase().includes(searchTerm) || (j.skills && j.skills.some((s) => s.toLowerCase().includes(searchTerm)));
    const matchType = typeFilter === "All" || j.type === typeFilter;
    const matchCategory = categoryFilter === "All" || j.category === categoryFilter;
    const matchLocation = locationFilter === "All" || j.location.toLowerCase().includes(locationFilter.toLowerCase());
    const matchSalary = j.salary >= minSalaryFilter;
    return matchSearch && matchType && matchCategory && matchLocation && matchSalary;
  });

  if (sortBy === "salary-desc") filteredJobs.sort((a, b) => b.salary - a.salary);
  else if (sortBy === "salary-asc") filteredJobs.sort((a, b) => a.salary - b.salary);
  else if (sortBy === "match") filteredJobs.sort((a, b) => getMatchScore(b.skills) - getMatchScore(a.skills));
  else filteredJobs.sort((a, b) => b.id - a.id);

  const recommendedJobs = jobs.filter(j => j.skills.some(s => userSkills.includes(s)) && !applied.includes(j.id)).slice(0, 3);
  const similarJobs = selectedJob ? jobs.filter(j => j.category === selectedJob.category && j.id !== selectedJob.id).slice(0, 3) : [];
  const isFiltering = search.trim() !== "" || typeFilter !== "All" || categoryFilter !== "All" || locationFilter !== "All" || minSalaryFilter > 0;

  const toggleSave = (jobId, e) => {
    e.stopPropagation();
    if (savedJobs.includes(jobId)) { setSavedJobs(savedJobs.filter(id => id !== jobId)); showToast("Job removed from saved ❌"); } 
    else { setSavedJobs([...savedJobs, jobId]); showToast("Job saved! ✅"); }
  };

  const handleApply = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.phone) return showToast("Please fill all required fields!");
    const newApp = { id: Date.now(), jobId: selectedJob.id, applicant: form.name, jobTitle: selectedJob.title, company: selectedJob.company, date: new Date().toLocaleDateString(), statusIndex: 0 };
    setApplications([...applications, newApp]); setApplied([...applied, selectedJob.id]);
    setNotifications([{ id: Date.now(), msg: `Applied to ${selectedJob.company}!`, time: "Just now", read: false }, ...notifications]);
    showToast("Application submitted! 🚀"); navigateTo("applications"); 
  };

  const updateAppStatus = (appId, newStatusIndex) => {
    setApplications(applications.map(app => app.id === appId ? { ...app, statusIndex: parseInt(newStatusIndex) } : app));
    showToast("Applicant Status Updated! 🔄");
  };

  const exportCSV = () => {
    const headers = ["ID", "Job Title", "Company", "Category", "Type", "Salary", "Urgent"];
    const rows = jobs.map(j => `${j.id},"${j.title}","${j.company}","${j.category}","${j.type}",${j.salary},${j.urgent ? 'Yes' : 'No'}`);
    const csvContent = "data:text/csv;charset=utf-8," + headers.join(",") + "\n" + rows.join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute("download", "JobPortal_Report.csv");
    document.body.appendChild(link);
    link.click();
    showToast("Download Started! 📥");
  };

  const withdrawApplication = (appId, jobId) => {
    if(window.confirm("Are you sure you want to withdraw this application?")) {
      setApplications(applications.filter(a => a.id !== appId));
      setApplied(applied.filter(id => id !== jobId));
      showToast("Application Withdrawn. 🗑️");
    }
  };

  const handlePostJob = (e) => {
    e.preventDefault();
    if (!postForm.title || !postForm.company || !postForm.salary) return showToast("Please fill required fields!");
    const newJob = { id: jobs.length + 1, ...postForm, companyId: 0, salary: parseInt(postForm.salary) || 0, salaryDisplay: postForm.salary + " PKR", skills: postForm.skills.split(",").map(s => s.trim()).filter(Boolean), posted: "Just now", rating: 0, reviews: 0 };
    setJobs([newJob, ...jobs]);
    setPostForm({ title: "", company: "", location: "", category: "Web Dev", type: "Full Time", salary: "", skills: "", description: "", urgent: false });
    showToast("Job posted successfully! 🎉"); navigateTo("home");
  };

  const toggleUrgent = (id) => { setJobs(jobs.map(j => j.id === id ? { ...j, urgent: !j.urgent } : j)); showToast("Job status updated! 🔄"); };
  const deleteJob = (id) => { if(window.confirm("Are you sure you want to delete this job?")) { setJobs(jobs.filter(j => j.id !== id)); showToast("Job deleted! 🗑️"); } };

  const saveProfile = (e) => { e.preventDefault(); showToast("Profile Updated Successfully! 👤"); };
  const addSkill = (e) => { e.preventDefault(); if (skillInput.trim() && !userSkills.includes(skillInput.trim())) { setUserSkills([...userSkills, skillInput.trim()]); setSkillInput(""); } };

  const handleSubscribeAlerts = (e) => { e.preventDefault(); if(alertEmail) { setAlertSuccess(`✅ Success! Job alerts subscribed for ${alertEmail}`); setAlertEmail(""); setTimeout(() => setAlertSuccess(""), 4000); } };
  const submitReview = (e) => { e.preventDefault(); if (!reviewForm.comment) return showToast("Please write a review comment!"); const newReview = { id: Date.now(), user: userProfile.name, rating: reviewForm.rating, comment: reviewForm.comment }; setCompanyReviews({ ...companyReviews, [selectedCompany.id]: [...(companyReviews[selectedCompany.id] || []), newReview] }); setReviewForm({ rating: 5, comment: "" }); showToast("Review added successfully! ⭐"); };
  const copyJobLink = () => { navigator.clipboard.writeText(`https://jobportal.pk/job/${selectedJob.id}`); showToast("Job Link Copied! 🔗"); };

  const getCategoryStats = () => { const stats = {}; jobs.forEach(j => { stats[j.category] = (stats[j.category] || 0) + 1; }); return stats; };
  const categoryStats = getCategoryStats();
  const maxJobsInCategory = Math.max(...Object.values(categoryStats), 1);
  const maxSalary = Math.max(...SALARY_DATA.map(d => d.max));

  const renderSkeletons = () => (
    <div className="job-grid">
      {[1,2,3,4,5,6].map(i => (
        <div key={i} className="job-card" style={{height: "200px"}}>
          <div className="skeleton sk-title"></div><div className="skeleton sk-text"></div><div className="skeleton sk-text" style={{width: "80%"}}></div>
          <div className="sk-tags" style={{marginTop: "auto"}}><div className="skeleton sk-tag"></div><div className="skeleton sk-tag"></div></div>
        </div>
      ))}
    </div>
  );

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {toast && <div className="toast">{toast}</div>}

      <nav className="navbar">
        <div className="nav-brand" onClick={() => navigateTo("home")}>💼 JobPortal PK <span>PRO</span></div>
        <button className="mobile-toggle" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? "✖" : "☰"}</button>

        <div className={`nav-links ${menuOpen ? "open" : ""}`}>
          <button className={page === "home" ? "active" : ""} onClick={() => navigateTo("home")}>{t[lang].jobs}</button>
          <button className={page === "companies" ? "active" : ""} onClick={() => navigateTo("companies")}>{t[lang].companies}</button>
          <button className={page === "salary" ? "active" : ""} onClick={() => navigateTo("salary")}>{t[lang].salaries}</button>
          <button className={page === "tips" ? "active" : ""} onClick={() => navigateTo("tips")}>{t[lang].tips}</button>
          <button className={page === "post" ? "active" : ""} onClick={() => navigateTo("post")}>{t[lang].postJob}</button>
          <button className={page === "applications" ? "active" : ""} onClick={() => navigateTo("applications")}>{t[lang].applications} {applications.length > 0 && <span className="badge">{applications.length}</span>}</button>
          <button className={page === "saved" ? "active" : ""} onClick={() => navigateTo("saved")}>{t[lang].saved}</button>
          <button className={page === "profile" ? "active" : ""} onClick={() => navigateTo("profile")}>{t[lang].profile}</button>
          <button className={page === "resume" ? "active" : ""} onClick={() => navigateTo("resume")}>{t[lang].resume}</button>
          <button className={page === "admin" ? "active" : ""} onClick={() => navigateTo("admin")}>{t[lang].admin}</button>
        </div>

        <div className="nav-actions">
          <button className="icon-btn" onClick={() => setLang(lang === "en" ? "ur" : "en")} style={{fontSize: "13px"}}>🌐 {lang === "en" ? "UR" : "EN"}</button>
          <div className="notif-wrapper">
            <button className="icon-btn" onClick={() => { setShowNotifs(!showNotifs); markAllRead(); }}>
              🔔 {notifications.filter(n => !n.read).length > 0 && <span className="badge red">{notifications.filter(n => !n.read).length}</span>}
            </button>
            {showNotifs && (
              <div className="notif-dropdown">
                <div className="notif-header"><span>Notifications</span>{notifications.length > 0 && <button className="clear-btn" onClick={() => setNotifications([])}>Clear All</button>}</div>
                {notifications.length === 0 ? <p style={{padding:"16px", textAlign:"center", fontSize:"13px", color:"#718096"}}>No new notifications</p> : 
                  notifications.map(n => (<div key={n.id} className={`notif-item ${!n.read ? "unread" : ""}`}><p>{n.msg}</p><span>{n.time}</span></div>))
                }
              </div>
            )}
          </div>
          <button className="icon-btn" onClick={() => setDarkMode(!darkMode)}>{darkMode ? "☀️" : "🌙"}</button>
        </div>
      </nav>

      {/* HOME PAGE */}
      {page === "home" && (
        <div className="home">
          <div className="hero">
            <h1>{t[lang].heroTitle}</h1>
            <p>{t[lang].heroSub}</p>
            <div className="search-bar">
              <input type="text" placeholder={t[lang].searchPlaceholder} value={search} onChange={(e) => setSearch(e.target.value)} />
              <span className="search-icon">🔍</span>
            </div>
            <div className="advanced-filters">
              <select className="filter-select" value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
                <option value="All">All Categories</option><option value="Web Dev">Web Development</option><option value="Mobile Dev">Mobile Development</option><option value="Backend Dev">Backend Development</option><option value="Design">UI/UX Design</option><option value="DevOps">DevOps & Cloud</option><option value="Government">Government / Public Sector</option>
              </select>
              <select className="filter-select" value={locationFilter} onChange={e => setLocationFilter(e.target.value)}>
                <option value="All">All Locations</option><option value="Karachi">Karachi</option><option value="Lahore">Lahore</option><option value="Jacobabad">Jacobabad</option><option value="Remote">Remote</option>
              </select>
              <select className="filter-select" value={typeFilter} onChange={e => setTypeFilter(e.target.value)}>
                <option value="All">All Job Types</option><option value="Full Time">Full Time</option><option value="Part Time">Part Time</option>
              </select>
              <div className="range-wrapper">
                <label>Min Salary: {minSalaryFilter === 0 ? "Any" : `${(minSalaryFilter/1000)}k PKR`}</label>
                <input type="range" min="0" max="150000" step="10000" value={minSalaryFilter} onChange={e => setMinSalaryFilter(parseInt(e.target.value))} />
              </div>
            </div>
          </div>

          <div className="container">
            {!isFiltering && recommendedJobs.length > 0 && (
              <div className="section">
                <h2 className="section-title">⭐ Recommended for You</h2>
                <div className="job-grid">
                  {recommendedJobs.map(job => {
                    const c = COMPANIES.find(c => c.name === job.company);
                    return <JobCard key={job.id} job={job} verified={c?.verified} matchScore={getMatchScore(job.skills)} saved={savedJobs.includes(job.id)} applied={applied.includes(job.id)} onToggleSave={toggleSave} onClick={() => { setSelectedJob(job); navigateTo("detail"); }} recommended />
                  })}
                </div>
              </div>
            )}

            <div className="results-row" style={{ marginTop: isFiltering ? "0" : "20px" }}>
              <span className="results-count">
                {filteredJobs.length} {t[lang].resultsFound}
                <select className="sort-select" value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                  <option value="newest">Sort By: Newest</option><option value="match">Sort By: Best Match 🔥</option><option value="salary-desc">Salary: High to Low</option><option value="salary-asc">Salary: Low to High</option>
                </select>
              </span>
              <div className="skill-section">
                <span className="skill-label">My Skills:</span>
                {userSkills.map(s => <span key={s} className="my-skill">{s} <button onClick={() => setUserSkills(userSkills.filter(x => x !== s))}>×</button></span>)}
                <form onSubmit={addSkill} style={{ display: "inline" }}>
                  <input className="skill-input" value={skillInput} onChange={e => setSkillInput(e.target.value)} placeholder="+ Add skill" />
                </form>
              </div>
            </div>

            {loading ? renderSkeletons() : (
              <>
                <div className="job-grid">
                  {filteredJobs.map(job => {
                    const c = COMPANIES.find(c => c.name === job.company);
                    return <JobCard key={job.id} job={job} verified={c?.verified} matchScore={getMatchScore(job.skills)} saved={savedJobs.includes(job.id)} applied={applied.includes(job.id)} onToggleSave={toggleSave} onClick={() => { setSelectedJob(job); navigateTo("detail"); }} />
                  })}
                </div>
                {filteredJobs.length === 0 && <div className="empty">No jobs found matching your filters. Try removing some.</div>}
              </>
            )}

            <div className="alert-box">
              <h3>Get Job Alerts via Email</h3>
              <p>Never miss an opportunity. Get notified when new roles match your skills.</p>
              <form className="alert-form" onSubmit={handleSubscribeAlerts}>
                <input type="email" placeholder="Enter your email address..." value={alertEmail} onChange={e => setAlertEmail(e.target.value)} required />
                <button type="submit">Subscribe</button>
              </form>
              {alertSuccess && <p style={{ marginTop: "16px", fontSize: "15px", fontWeight: "600", color: "#86efac" }}>{alertSuccess}</p>}
            </div>
          </div>
        </div>
      )}

      {/* DETAIL PAGE */}
      {page === "detail" && selectedJob && (
        <div className="container detail-page">
          <button className="back-btn" onClick={() => navigateTo("home")}>← Back</button>
          
          {loading ? ( <div className="detail-card"><div className="skeleton sk-title" style={{height: "30px", width:"80%"}}></div><div className="skeleton sk-text" style={{height: "100px", width:"100%"}}></div></div> ) : (
            <>
              <div className="detail-card">
                {selectedJob.urgent && <span className="urgent-tag" style={{top: 16}}>URGENT HIRING</span>}
                <div className="detail-header" style={{marginTop: selectedJob.urgent ? "15px" : "0"}}>
                  <div>
                    <h1>{selectedJob.title}</h1>
                    <p className="company" onClick={() => { const c = COMPANIES.find(c => c.name === selectedJob.company); if(c){setSelectedCompany(c); navigateTo("company-detail");} }} style={{ cursor: selectedJob.companyId ? "pointer" : "default", textDecoration: selectedJob.companyId ? "underline" : "none" }}>
                      {selectedJob.company} {COMPANIES.find(c => c.name === selectedJob.company)?.verified && <span className="verified-icon" title="Verified Company">✔️</span>}
                    </p>
                    <div style={{marginTop: "8px"}}>
                      <span className="type-badge part" style={{marginRight: "8px"}}>{selectedJob.category}</span>
                      <span className="match-score">🔥 {getMatchScore(selectedJob.skills)}% Match</span>
                    </div>
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "flex-end", gap: 10 }}>
                    <span className={`type-badge ${selectedJob.type === "Full Time" ? "full" : "part"}`}>{selectedJob.type}</span>
                    <button className="save-btn" onClick={copyJobLink}>🔗 Share</button>
                    <button className={`save-btn ${savedJobs.includes(selectedJob.id) ? "saved" : ""}`} onClick={(e) => toggleSave(selectedJob.id, e)}>
                      {savedJobs.includes(selectedJob.id) ? "🔖 Saved" : "🔖 Save"}
                    </button>
                  </div>
                </div>
                <div className="detail-meta">
                  <div className="meta-item">📍 {selectedJob.location}</div><div className="meta-item">💰 {selectedJob.salaryDisplay}</div>
                </div>
                <div className="detail-section">
                  <h3>Required Skills</h3>
                  <div className="skills">{selectedJob.skills.map(s => <span key={s} className={`skill-tag ${userSkills.includes(s) ? "matched" : ""}`}>{s} {userSkills.includes(s) ? "✓" : ""}</span>)}</div>
                </div>
                <div className="detail-section"><h3>Job Description</h3><p>{selectedJob.description}</p></div>
                
                {applied.includes(selectedJob.id) ? (
                  <div className="already-applied">✅ You have already applied for this job.</div>
                ) : (
                  <div className="apply-section">
                    <h3>Apply for this Position</h3>
                    <form onSubmit={handleApply} className="apply-form">
                      <div className="form-row">
                        <div className="form-group"><label>Full Name *</label><input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} required /></div>
                        <div className="form-group"><label>Email *</label><input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} required /></div>
                      </div>
                      <div className="form-group"><label>Phone *</label><input type="text" placeholder="+92 300 0000000" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} required /></div>
                      <div className="form-group">
                        <label>Upload Resume (PDF)</label>
                        {!form.resume ? (
                          <div className="resume-upload" onClick={() => document.getElementById("resumeInput").click()}><span>📎 Click to upload resume (PDF, DOC)</span></div>
                        ) : (
                          <div className="resume-preview">
                            <div className="resume-preview-info"><span>📄</span><div><div style={{fontWeight: 600}}>{form.resume.name}</div></div></div>
                            <button type="button" className="remove-resume" onClick={() => setForm({...form, resume: null})}>×</button>
                          </div>
                        )}
                        <input id="resumeInput" type="file" accept=".pdf,.doc,.docx" style={{ display: "none" }} onChange={e => { if(e.target.files[0]) setForm({ ...form, resume: e.target.files[0] }); }} />
                      </div>
                      <button type="submit" className="submit-btn">Submit Application 🚀</button>
                    </form>
                  </div>
                )}
              </div>
              {similarJobs.length > 0 && (
                <div style={{ marginTop: "40px" }}>
                  <h3 className="section-title">Similar Jobs you might like</h3>
                  <div className="job-grid">
                    {similarJobs.map(job => {
                      const c = COMPANIES.find(c => c.name === job.company);
                      return <JobCard key={job.id} job={job} verified={c?.verified} matchScore={getMatchScore(job.skills)} saved={savedJobs.includes(job.id)} applied={applied.includes(job.id)} onToggleSave={toggleSave} onClick={() => { setSelectedJob(job); window.scrollTo(0,0); }} />
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* RESUME BUILDER PAGE */}
      {page === "resume" && (
        <div className="container">
          <div style={{display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "20px", flexWrap:"wrap"}}>
            <h2 className="page-title" style={{margin:0}}>📄 Resume Builder</h2>
            <button className="print-btn" onClick={() => window.print()} style={{margin:0}}>🖨️ Print / Save as PDF</button>
          </div>
          
          <div className="resume-paper">
            <div className="res-header">
              <h1 className="res-name">{userProfile.name.toUpperCase()}</h1>
              <div className="res-contact">
                <span>📧 {userProfile.email}</span> | <span>📞 {userProfile.phone}</span> | <span>📍 Karachi, Pakistan</span>
              </div>
            </div>
            
            <div className="res-section">
              <h3 className="res-section-title">💼 Professional Summary</h3>
              <p className="res-text">{userProfile.bio} Dedicated and detail-oriented professional aiming to leverage my skills in a dynamic environment to contribute to company growth and team success.</p>
            </div>

            <div className="res-section">
              <h3 className="res-section-title">🛠️ Technical Skills</h3>
              <div className="res-skills">
                {userSkills.map(s => <span key={s} className="res-skill-badge">{s}</span>)}
              </div>
            </div>

            <div className="res-section">
              <h3 className="res-section-title">🎓 Education</h3>
              <p className="res-text" style={{fontWeight: 700, marginBottom: "4px"}}>Bachelor of Science in Software Engineering</p>
              <p className="res-text" style={{color: "#718096", fontSize: "14px"}}>Sindh Madressatul Islam University | 2023 - 2027</p>
            </div>
          </div>
        </div>
      )}

      {/* ADMIN DASHBOARD (Kanban, Analytics, Manage Jobs Table) */}
      {page === "admin" && (
        <div className="container">
          <div style={{display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"24px", flexWrap:"wrap", gap:"10px"}}>
            <h2 className="page-title" style={{margin:0}}>⚙️ Admin Dashboard</h2>
            <button className="submit-btn" onClick={exportCSV}>📥 Export Jobs (CSV)</button>
          </div>

          <div className="admin-stats">
            <div className="stat-card"><h4>Total Jobs Posted</h4><div className="num">{jobs.length}</div></div>
            <div className="stat-card"><h4>Total Applications</h4><div className="num">{applications.length}</div></div>
            <div className="stat-card"><h4>Registered Companies</h4><div className="num">{COMPANIES.length}</div></div>
          </div>

          <div className="admin-chart-card">
            <h3 className="section-title" style={{marginBottom: "20px"}}>📊 Jobs per Category</h3>
            {Object.keys(categoryStats).map(category => (
              <div key={category} className="chart-bar-row">
                <span className="chart-bar-label">{category}</span>
                <div className="chart-bar-track">
                  <div className="chart-bar-fill" style={{ width: `${(categoryStats[category] / maxJobsInCategory) * 100}%` }}></div>
                </div>
                <span style={{fontSize: "12px", fontWeight: "600", width: "20px"}}>{categoryStats[category]}</span>
              </div>
            ))}
          </div>

          <h3 className="section-title" style={{marginTop: "30px"}}>📋 ATS Kanban Board (Applications)</h3>
          <p style={{color: "#718096", fontSize: "14px", marginBottom: "16px"}}>Manage candidate application statuses here.</p>
          
          <div className="kanban-board">
            {TRACKER_STEPS.map((step, index) => (
              <div key={step} className="kanban-col">
                <h4>{step} <span className="badge">{applications.filter(a => a.statusIndex === index).length}</span></h4>
                {applications.filter(a => a.statusIndex === index).map(app => (
                  <div key={app.id} className="kanban-card">
                    <h5>{app.applicant}</h5>
                    <p>{app.jobTitle} at {app.company}</p>
                    <select className="kanban-select" value={app.statusIndex} onChange={(e) => updateAppStatus(app.id, e.target.value)}>
                      {TRACKER_STEPS.map((s, i) => <option key={i} value={i}>Move to: {s}</option>)}
                    </select>
                  </div>
                ))}
              </div>
            ))}
          </div>

          <h3 className="section-title" style={{marginTop: "40px"}}>🛠️ Manage Jobs</h3>
          <div className="admin-table-wrapper">
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Job Title</th>
                  <th>Company</th>
                  <th>Category</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {jobs.map(job => (
                  <tr key={job.id}>
                    <td>{job.title} {job.urgent && <span className="badge red" style={{position:"relative", top:0, right:0, marginLeft:"6px"}}>URGENT</span>}</td>
                    <td>{job.company}</td>
                    <td><span className="skill-tag">{job.category}</span></td>
                    <td>
                      <button className="btn-edit" onClick={() => toggleUrgent(job.id)}>
                        {job.urgent ? "Remove Urgent" : "Mark Urgent"}
                      </button>
                      <button className="btn-delete" onClick={() => deleteJob(job.id)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* USER PROFILE PAGE */}
      {page === "profile" && (
        <div className="container">
          <h2 className="page-title">👤 My Profile</h2>
          <div className="detail-card" style={{ maxWidth: "780px", margin: "0 auto" }}>
            <form onSubmit={saveProfile} className="apply-form">
              <div className="form-row">
                <div className="form-group"><label>Full Name</label><input type="text" value={userProfile.name} onChange={e => setUserProfile({...userProfile, name: e.target.value})} /></div>
                <div className="form-group"><label>Email</label><input type="email" value={userProfile.email} onChange={e => setUserProfile({...userProfile, email: e.target.value})} /></div>
              </div>
              <div className="form-group"><label>Phone Number</label><input type="text" value={userProfile.phone} onChange={e => setUserProfile({...userProfile, phone: e.target.value})} /></div>
              <div className="form-group"><label>Bio</label><textarea rows="3" value={userProfile.bio} onChange={e => setUserProfile({...userProfile, bio: e.target.value})} /></div>
              <button type="submit" className="submit-btn">Save Profile 💾</button>
            </form>
          </div>
        </div>
      )}

      {/* APPLICATIONS TRACKER */}
      {page === "applications" && (
        <div className="container">
          <h2 className="page-title">My Applications Tracking</h2>
          {applications.length === 0 ? <div className="empty">No applications yet.</div> : (
            <div className="app-list">
              {applications.map((app) => (
                <div key={app.id} className="app-card">
                  <div className="app-card-top">
                    <div>
                      <h3>{app.jobTitle}</h3><p>{app.company}</p><span className="app-date">Applied on: {app.date}</span>
                    </div>
                    <button className="btn-withdraw" onClick={() => withdrawApplication(app.id, app.jobId)}>Withdraw</button>
                  </div>
                  <div className="progress-tracker">
                    {TRACKER_STEPS.map((step, index) => (
                      <div key={step} className={`tracker-step ${index <= app.statusIndex ? "active" : ""}`}>
                        <div className="step-circle">{index <= app.statusIndex ? "✓" : index + 1}</div>
                        <span className="step-label">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* SAVED JOBS PAGE */}
      {page === "saved" && (
        <div className="container">
          <h2 className="page-title">🔖 Saved Jobs</h2>
          {savedJobs.length === 0 ? <div className="empty">No saved jobs yet.</div> : (
            <div className="job-grid">
              {jobs.filter(j => savedJobs.includes(j.id)).map(job => {
                const c = COMPANIES.find(c => c.name === job.company);
                return <JobCard key={job.id} job={job} verified={c?.verified} matchScore={getMatchScore(job.skills)} saved={true} applied={applied.includes(job.id)} onToggleSave={toggleSave} onClick={() => { setSelectedJob(job); navigateTo("detail"); }} />
              })}
            </div>
          )}
        </div>
      )}

      {/* POST JOB PAGE */}
      {page === "post" && (
        <div className="container">
          <div className="detail-card" style={{ maxWidth: "780px", margin: "0 auto" }}>
            <h2 style={{ fontSize: "24px", marginBottom: "6px" }}>Post a New Job</h2>
            <form onSubmit={handlePostJob} className="apply-form" style={{marginTop:"20px"}}>
              <div className="form-row">
                <div className="form-group"><label>Job Title *</label><input type="text" value={postForm.title} onChange={e => setPostForm({ ...postForm, title: e.target.value })} required /></div>
                <div className="form-group"><label>Company Name *</label><input type="text" value={postForm.company} onChange={e => setPostForm({ ...postForm, company: e.target.value })} required/></div>
              </div>
              <div className="form-row">
                <div className="form-group"><label>Location</label><input type="text" value={postForm.location} onChange={e => setPostForm({ ...postForm, location: e.target.value })} /></div>
                <div className="form-group">
                  <label>Category</label>
                  <select value={postForm.category} onChange={e => setPostForm({ ...postForm, category: e.target.value })}>
                    <option>Web Dev</option><option>Mobile Dev</option><option>Backend Dev</option><option>Design</option><option>DevOps</option><option>Government</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Job Type</label>
                  <select value={postForm.type} onChange={e => setPostForm({ ...postForm, type: e.target.value })}><option>Full Time</option><option>Part Time</option></select>
                </div>
                <div className="form-group"><label>Salary (Numeric) *</label><input type="number" value={postForm.salary} onChange={e => setPostForm({ ...postForm, salary: e.target.value })} required/></div>
              </div>
              <div className="form-group"><label>Required Skills</label><input type="text" placeholder="React, Python" value={postForm.skills} onChange={e => setPostForm({ ...postForm, skills: e.target.value })} /></div>
              <div className="form-group"><label>Job Description</label><textarea rows="3" value={postForm.description} onChange={e => setPostForm({ ...postForm, description: e.target.value })} /></div>
              <div className="form-group checkbox-group">
                <input type="checkbox" id="urgentCheck" checked={postForm.urgent} onChange={e => setPostForm({ ...postForm, urgent: e.target.checked })} />
                <label htmlFor="urgentCheck">Mark as Urgent Hiring 🚨</label>
              </div>
              <button type="submit" className="submit-btn" style={{marginTop: "10px"}}>Post Job 💼</button>
            </form>
          </div>
        </div>
      )}

      {/* SALARIES PAGE */}
      {page === "salary" && (
        <div className="container">
          <h2 className="page-title">💰 Salary Comparison Chart</h2>
          <div className="salary-chart">
            {SALARY_DATA.map(d => (
              <div key={d.role} className="salary-row">
                <div className="salary-role">{d.role}</div>
                <div className="salary-bars">
                  <div className="bar-container"><div className="bar min" style={{ width: `${(d.min / maxSalary) * 100}%` }}><span className="bar-label">{(d.min/1000).toFixed(0)}k</span></div></div>
                  <div className="bar-container"><div className="bar avg" style={{ width: `${(d.avg / maxSalary) * 100}%` }}><span className="bar-label">{(d.avg/1000).toFixed(0)}k</span></div></div>
                  <div className="bar-container"><div className="bar max" style={{ width: `${(d.max / maxSalary) * 100}%` }}><span className="bar-label">{(d.max/1000).toFixed(0)}k</span></div></div>
                </div>
              </div>
            ))}
            <div className="chart-legend">
              <span><span className="legend-dot min"></span>Minimum</span><span><span className="legend-dot avg"></span>Average</span><span><span className="legend-dot max"></span>Maximum</span>
            </div>
          </div>
        </div>
      )}

      {/* COMPANIES PAGE */}
      {page === "companies" && (
        <div className="container">
          <h2 className="page-title">Top Companies Hiring</h2>
          <div className="company-grid">
            {COMPANIES.map(c => {
              const companyJobsCount = jobs.filter(j => j.companyId === c.id).length;
              return (
                <div key={c.id} className="company-card" onClick={() => { setSelectedCompany(c); navigateTo("company-detail"); }}>
                  <div className="company-logo">{c.logo}</div>
                  <h3>{c.name} {c.verified && <span className="verified-icon" title="Verified Company">✔️</span>}</h3>
                  <p className="company-industry">{c.industry}</p>
                  <div className="company-meta"><span>📍 {c.location}</span><span>👥 {c.size}</span></div>
                  <div className="company-jobs-count">{companyJobsCount} open positions</div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* COMPANY DETAIL PAGE */}
      {page === "company-detail" && selectedCompany && (
        <div className="container detail-page">
          <button className="back-btn" onClick={() => navigateTo("companies")}>← Back</button>
          <div className="detail-card">
            <div className="company-detail-header">
              <div className="company-logo big">{selectedCompany.logo}</div>
              <div>
                <h1 style={{display:"flex", alignItems:"center", gap:"8px"}}>{selectedCompany.name} {selectedCompany.verified && <span className="verified-icon" title="Verified Company">✔️</span>}</h1>
                <p className="company-industry">{selectedCompany.industry}</p>
              </div>
            </div>
            
            <div className="detail-section">
              <h3 className="section-title">Open Positions</h3>
              <div className="job-grid">
                {jobs.filter(j => j.companyId === selectedCompany.id).map(job => (
                  <JobCard key={job.id} job={job} verified={selectedCompany.verified} matchScore={getMatchScore(job.skills)} saved={savedJobs.includes(job.id)} applied={applied.includes(job.id)} onToggleSave={toggleSave} onClick={() => { setSelectedJob(job); navigateTo("detail"); }} />
                ))}
                {jobs.filter(j => j.companyId === selectedCompany.id).length === 0 && <p className="empty">No open positions.</p>}
              </div>
            </div>

            <div className="reviews-container">
              <h3 className="section-title">Company Reviews</h3>
              {(companyReviews[selectedCompany.id] || []).map(r => (
                <div key={r.id} className="review-card">
                  <div className="review-header"><span className="review-user">👤 {r.user}</span><StarRating rating={r.rating} /></div>
                  <p className="review-comment">{r.comment}</p>
                </div>
              ))}
              <form className="review-form" onSubmit={submitReview}>
                <h4 style={{marginBottom: 10}}>Write a Review</h4>
                <div className="form-group"><label>Rating (1-5)</label><select value={reviewForm.rating} onChange={e => setReviewForm({...reviewForm, rating: parseInt(e.target.value)})}>{[5,4,3,2,1].map(num => <option key={num} value={num}>{num} Stars</option>)}</select></div>
                <div className="form-group" style={{marginTop: 10}}><label>Your Feedback</label><textarea rows="3" value={reviewForm.comment} onChange={e => setReviewForm({...reviewForm, comment: e.target.value})}></textarea></div>
                <button type="submit" className="submit-btn" style={{marginTop: 10}}>Post Review</button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* TIPS PAGE */}
      {page === "tips" && (
        <div className="container">
          <h2 className="page-title">💡 Interview Preparation Tips</h2>
          <div className="tips-grid">
            {INTERVIEW_TIPS.map(tip => (
              <div key={tip.id} className="tip-card"><h3>{tip.title}</h3><p>{tip.content}</p></div>
            ))}
          </div>
        </div>
      )}

      <footer className="footer"><p>© 2026 JobPortal PK</p></footer>
    </div>
  );
}

function JobCard({ job, verified, saved, matchScore, applied, onToggleSave, onClick, recommended }) {
  return (
    <div className={`job-card ${recommended ? "recommended" : ""}`} onClick={onClick}>
      {recommended && <div className="rec-tag">⭐ Recommended</div>}
      {job.urgent && <span className="urgent-tag">URGENT</span>}
      <div className="job-card-header">
        <div>
          <h3>{job.title}</h3>
          <p className="company">{job.company} {verified && <span className="verified-icon" title="Verified Company">✔️</span>}</p>
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
          {matchScore > 0 && <span className="match-score">🔥 {matchScore}% Match</span>}
        </div>
      </div>
      <div className="job-meta"><span>📍 {job.location}</span><span>💰 {job.salaryDisplay}</span></div>
      <div className="skills">{job.skills.map(s => <span key={s} className="skill-tag">{s}</span>)}</div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: "14px" }}>
        <span className={`type-badge ${job.type === "Full Time" ? "full" : "part"}`}>{job.type}</span>
        <button className={`save-icon ${saved ? "saved" : ""}`} onClick={(e) => onToggleSave(job.id, e)}>{saved ? "🔖 Saved" : "🔖 Save"}</button>
      </div>
      {applied && <div className="applied-badge">✅ Applied</div>}
    </div>
  );
}