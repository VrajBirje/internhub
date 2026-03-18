// pages/admin/AdminStudents.tsx
import React, { useEffect, useState } from "react";
import { useAppSelector, useAppDispatch } from "../../store";
import { fetchStudents, fetchStudentById } from "../../store/adminSlice";
import { Users, Search, Filter, Eye, Edit, Download } from "lucide-react";
import "../../assets/styles/AdminStudents.scss";

const AdminStudents: React.FC = () => {
  const dispatch = useAppDispatch();
  const { students, studentsLoading, studentsPagination } = useAppSelector((state) => state.admin);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    dispatch(fetchStudents({ page: currentPage, limit: 10 }));
  }, [dispatch, currentPage]);

  const handleViewStudent = (studentId: string) => {
    dispatch(fetchStudentById(studentId));
    // Navigate to student details or open modal
  };

  return (
    <div className="admin-students">
      <div className="page-header">
        <div className="header-content">
          <h1>
            <Users size={24} />
            Students Management
          </h1>
          <p>Manage and view all registered students</p>
        </div>
      </div>

      <div className="page-toolbar">
        <div className="search-box">
          <Search size={20} />
          <input
            type="text"
            placeholder="Search students by name, SAP ID, email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="toolbar-actions">
          <button className="filter-btn">
            <Filter size={16} />
            Filter
          </button>
          <button className="export-btn">
            <Download size={16} />
            Export
          </button>
        </div>
      </div>

      <div className="students-table-container">
        <table className="students-table">
          <thead>
            <tr>
              <th>SAP ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Profile %</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {studentsLoading ? (
              <tr>
                <td colSpan={7} className="loading-row">
                  Loading students...
                </td>
              </tr>
            ) : students.length === 0 ? (
              <tr>
                <td colSpan={7} className="empty-row">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student._id}>
                  <td>{student.sapId}</td>
                  <td>{student.firstName} {student.lastName}</td>
                  <td>{student.alternateEmail || "N/A"}</td>
                  <td>{student.phoneNumber}</td>
                  <td>
                    <div className="progress-cell">
                      <span>{student.profileCompletion}%</span>
                      <div className="progress-bar">
                        <div
                          className="progress-fill"
                          style={{ width: `${student.profileCompletion}%` }}
                        />
                      </div>
                    </div>
                  </td>
                  <td>
                    <span className={`status-badge ${student.isRegistrationComplete ? 'complete' : 'incomplete'}`}>
                      {student.isRegistrationComplete ? 'Complete' : 'Incomplete'}
                    </span>
                  </td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="action-btn view"
                        onClick={() => handleViewStudent(student._id)}
                      >
                        <Eye size={14} />
                      </button>
                      <button className="action-btn edit">
                        <Edit size={14} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {studentsPagination.totalPages > 1 && (
        <div className="pagination">
          <button
            className="pagination-btn"
            disabled={currentPage === 1}
            onClick={() => setCurrentPage(prev => prev - 1)}
          >
            Previous
          </button>
          
          <div className="page-numbers">
            {Array.from({ length: Math.min(5, studentsPagination.totalPages) }, (_, i) => {
              const pageNum = i + 1;
              return (
                <button
                  key={pageNum}
                  className={`page-number ${currentPage === pageNum ? 'active' : ''}`}
                  onClick={() => setCurrentPage(pageNum)}
                >
                  {pageNum}
                </button>
              );
            })}
          </div>
          
          <button
            className="pagination-btn"
            disabled={currentPage === studentsPagination.totalPages}
            onClick={() => setCurrentPage(prev => prev + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};

export default AdminStudents;