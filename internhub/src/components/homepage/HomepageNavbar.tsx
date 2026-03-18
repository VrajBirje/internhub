import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAppSelector, useAppDispatch } from "../../store";
import { logout } from "../../store/authSlice";
import Button from "../common/Button";

const HomepageNavbar: React.FC = () => {
  const [activeMenu, setActiveMenu] = useState<
    "categories" | "skills" | "locations"
  >("categories");
  const [showDropdown, setShowDropdown] = useState(false);
  const [showProfileDropdown, setShowProfileDropdown] = useState(false);
  
  const dropdownRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { token, user } = useAppSelector((state: any) => state.auth);

  // Handle click outside to close dropdowns
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setShowDropdown(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileDropdown(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    dispatch(logout());
    setShowProfileDropdown(false);
    navigate("/");
  };

  const handleProfileClick = () => {
    setShowProfileDropdown(!showProfileDropdown);
  };

  const getProfileLink = () => {
    if (!user) return "/";
    
    switch (user.userType) {
      case 'student':
        return '/student/dashboard';
      case 'employer':
        return '/company/dashboard';
      case 'superadmin':
        return '/superadmin/dashboard';
      default:
        return '/';
    }
  };

  const getDashboardName = () => {
    if (!user) return "Dashboard";
    
    switch (user.userType) {
      case 'student':
        return "Student Dashboard";
      case 'employer':
        return "Company Dashboard";
      case 'superadmin':
        return "Admin Dashboard";
      default:
        return "Dashboard";
    }
  };

  return (
    <div className="hp-navbar">
      <div className="nav-left">
        <Link className="brand" to="/">
          InternHub
        </Link>

        <div className="dropdown" ref={dropdownRef}>
          <button
            className="nav-link-btn"
            onMouseEnter={() => setShowDropdown(true)}
            onMouseLeave={() => setShowDropdown(false)}
          >
            Internships ▾
          </button>

          {showDropdown && (
            <div
              className="dropdown-menu"
              onMouseEnter={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <div className="dropdown-inner">
                {/* LEFT: MAIN OPTIONS */}
                <div className="menu-left">
                  <div
                    className={`menu-item ${
                      activeMenu === "categories" ? "active" : ""
                    }`}
                    onMouseEnter={() => setActiveMenu("categories")}
                  >
                    Top Categories
                  </div>

                  <div
                    className={`menu-item ${
                      activeMenu === "skills" ? "active" : ""
                    }`}
                    onMouseEnter={() => setActiveMenu("skills")}
                  >
                    Top Skills
                  </div>

                  <div
                    className={`menu-item ${
                      activeMenu === "locations" ? "active" : ""
                    }`}
                    onMouseEnter={() => setActiveMenu("locations")}
                  >
                    Top Locations
                  </div>
                </div>

                {/* RIGHT: SUB OPTIONS */}
                <div className="menu-right">
                  {activeMenu === "categories" && (
                    <>
                      <Link to="/internships?category=web-development" className="sub-item">
                        Web Development
                      </Link>
                      <Link to="/internships?category=app-development" className="sub-item">
                        App Development
                      </Link>
                      <Link to="/internships?category=data-science" className="sub-item">
                        Data Science
                      </Link>
                      <Link to="/internships?category=ui-ux-design" className="sub-item">
                        UI / UX Design
                      </Link>
                    </>
                  )}

                  {activeMenu === "skills" && (
                    <>
                      <Link to="/internships?skill=react" className="sub-item">
                        React
                      </Link>
                      <Link to="/internships?skill=nodejs" className="sub-item">
                        Node.js
                      </Link>
                      <Link to="/internships?skill=flutter" className="sub-item">
                        Flutter
                      </Link>
                      <Link to="/internships?skill=python" className="sub-item">
                        Python
                      </Link>
                    </>
                  )}

                  {activeMenu === "locations" && (
                    <>
                      <Link to="/internships?location=remote" className="sub-item">
                        Work from Home
                      </Link>
                      <Link to="/internships?location=bangalore" className="sub-item">
                        Bangalore
                      </Link>
                      <Link to="/internships?location=delhi" className="sub-item">
                        Delhi
                      </Link>
                      <Link to="/internships?location=mumbai" className="sub-item">
                        Mumbai
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="nav-right">
        <div className="hp-search">
          <input placeholder="Search internships, skills, companies..." />
          <Button variant="search" size="small">
            Search
          </Button>
        </div>

        {token && user ? (
          // Show profile icon when logged in
          <div className="profile-icon" ref={profileRef}>
            <div className="profile-trigger" onClick={handleProfileClick}>
              <span className="profile-initial">
                {user.username.charAt(0).toUpperCase()}
              </span>
            </div>

            {/* Profile dropdown */}
            {showProfileDropdown && (
              <div className="profile-dropdown">
                <div className="profile-info">
                  <strong>{user.username}</strong>
                  <span>{user.email}</span>
                  <small className="user-type">{user.userType.toUpperCase()}</small>
                </div>

                <div className="profile-menu">
                  <Link to={getProfileLink()} onClick={() => setShowProfileDropdown(false)}>
                    {getDashboardName()}
                  </Link>
                  
                  {user.userType === 'student' && (
                    <>
                      <Link to="/student/applications" onClick={() => setShowProfileDropdown(false)}>
                        My Applications
                      </Link>
                      <Link to="/student/saved" onClick={() => setShowProfileDropdown(false)}>
                        My Saved Internships
                      </Link>
                      <Link to="/student/profile" onClick={() => setShowProfileDropdown(false)}>
                        My Profile
                      </Link>
                    </>
                  )}
                  
                  {user.userType === 'employer' && (
                    <>
                      <Link to="/company/postings" onClick={() => setShowProfileDropdown(false)}>
                        My Job Postings
                      </Link>
                      <Link to="/company/applications" onClick={() => setShowProfileDropdown(false)}>
                        View Applications
                      </Link>
                      <Link to="/company/profile" onClick={() => setShowProfileDropdown(false)}>
                        Company Profile
                      </Link>
                    </>
                  )}
                  
                  <div className="dropdown-divider"></div>
                  
                  <Link to="/help" onClick={() => setShowProfileDropdown(false)}>
                    Help & Support
                  </Link>
                  <Link to="/settings" onClick={() => setShowProfileDropdown(false)}>
                    Settings
                  </Link>
                  
                  <div className="dropdown-divider"></div>
                  
                  <button className="logout-btn" onClick={handleLogout}>
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          // Show auth buttons when not logged in
          <>
            <Button
              as="link"
              to="/auth/login"
              variant="nav"
              size="small"
            >
              Login
            </Button>
            <Button
              as="link"
              to="/auth/student-register"
              variant="nav-filled"
              size="small"
            >
              Register
            </Button>
            <Button
              as="link"
              to="/auth/company-register"
              variant="ghost"
              size="small"
            >
              Company Register
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default HomepageNavbar;