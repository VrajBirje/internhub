import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../../store';
import { fetchStudentInternships, searchStudentInternships, setPage } from '../../store/studentInternshipSlice';
import InternshipCard from '../../components/InternshipCard';
import '../../assets/styles/InternshipListings.scss';

const CATEGORIES = [
    { id: '68ab271462b44e0102fc6384', name: 'Web Development' },
    { id: '64f1a2b3c5d6e7f8a9b0c1d2', name: 'Mobile App Development' },
    { id: '64f1a2b3c5d6e7f8a9b0c1d3', name: 'Data Science' },
    { id: '64f1a2b3c5d6e7f8a9b0c1d4', name: 'Marketing' },
];

const SKILLS = ["JavaScript", "React", "Node.js", "Python", "Java", "Figma", "SEO", "C++"];
const LOCATION_TYPES = ["Remote", "On-site", "Hybrid"];

const InternshipListings: React.FC = () => {
    const dispatch = useAppDispatch();
    const { internships, loading, error, page, totalPages } = useAppSelector(state => state.studentInternships);

    const [searchQuery, setSearchQuery] = useState('');
    const [filters, setFilters] = useState({
        locationType: '',
        isPaid: undefined as boolean | undefined,
        category: '',
        skills: [] as string[]
    });

    const loadInternships = () => {
        if (searchQuery.trim()) {
            dispatch(searchStudentInternships({ q: searchQuery, page, limit: 10, ...filters }));
        } else {
            dispatch(fetchStudentInternships({ page, limit: 10, ...filters }));
        }
    };

    useEffect(() => {
        loadInternships();
    }, [dispatch, page, filters]); // Reload on page or filter change

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        dispatch(setPage(1)); // Reset to first page
        loadInternships();
    };

    const handleFilterChange = (type: string, value: any) => {
        setFilters(prev => {
            if (type === 'skills') {
                const currentSkills = prev.skills;
                if (currentSkills.includes(value)) {
                    return { ...prev, skills: currentSkills.filter(s => s !== value) };
                } else {
                    return { ...prev, skills: [...currentSkills, value] };
                }
            }
            return { ...prev, [type]: value };
        });
        dispatch(setPage(1));
    };

    const clearFilters = () => {
        setFilters({
            locationType: '',
            isPaid: undefined,
            category: '',
            skills: []
        });
        setSearchQuery('');
        dispatch(setPage(1));
    };

    return (
        <div className="internship-listings-container">
            <div className="listings-header">
                <h1>Browse Internships</h1>
                <form className="search-bar" onSubmit={handleSearch}>
                    <input 
                        type="text" 
                        placeholder="Search for roles, companies, or keywords..." 
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    <button type="submit">Search</button>
                </form>
            </div>

            <div className="listings-content">
                <aside className="filters-sidebar">
                    <h3>
                        Filters
                        <button className="clear-filters" onClick={clearFilters}>Clear filters</button>
                    </h3>

                    <div className="filter-group">
                        <h4>Location</h4>
                        <label>
                            <input 
                                type="radio" 
                                name="locationType" 
                                checked={filters.locationType === ''}
                                onChange={() => handleFilterChange('locationType', '')}
                            />
                            All
                        </label>
                        {LOCATION_TYPES.map(loc => (
                            <label key={loc}>
                                <input 
                                    type="radio" 
                                    name="locationType" 
                                    checked={filters.locationType === loc}
                                    onChange={() => handleFilterChange('locationType', loc)}
                                />
                                {loc}
                            </label>
                        ))}
                    </div>

                    <div className="filter-group">
                        <h4>Stipend</h4>
                        <label>
                            <input 
                                type="radio" 
                                name="isPaid" 
                                checked={filters.isPaid === undefined}
                                onChange={() => handleFilterChange('isPaid', undefined)}
                            />
                            Any
                        </label>
                        <label>
                            <input 
                                type="radio" 
                                name="isPaid" 
                                checked={filters.isPaid === true}
                                onChange={() => handleFilterChange('isPaid', true)}
                            />
                            Paid
                        </label>
                        <label>
                            <input 
                                type="radio" 
                                name="isPaid" 
                                checked={filters.isPaid === false}
                                onChange={() => handleFilterChange('isPaid', false)}
                            />
                            Unpaid
                        </label>
                    </div>

                    <div className="filter-group">
                        <h4>Category</h4>
                        <label>
                            <input 
                                type="radio" 
                                name="category" 
                                checked={filters.category === ''}
                                onChange={() => handleFilterChange('category', '')}
                            />
                            All Categories
                        </label>
                        {CATEGORIES.map(cat => (
                            <label key={cat.id}>
                                <input 
                                    type="radio" 
                                    name="category" 
                                    checked={filters.category === cat.id}
                                    onChange={() => handleFilterChange('category', cat.id)}
                                />
                                {cat.name}
                            </label>
                        ))}
                    </div>

                    <div className="filter-group">
                        <h4>Skills</h4>
                        {SKILLS.map(skill => (
                            <label key={skill}>
                                <input 
                                    type="checkbox" 
                                    checked={filters.skills.includes(skill)}
                                    onChange={() => handleFilterChange('skills', skill)}
                                />
                                {skill}
                            </label>
                        ))}
                    </div>
                </aside>

                <main className="main-listings">
                    {loading && <div className="loading-state"><h3>Loading internships...</h3><p>Finding the best opportunities for you.</p></div>}
                    
                    {error && <div className="error-state"><h3>Oops!</h3><p>{error}</p></div>}
                    
                    {!loading && !error && internships.length === 0 && (
                        <div className="empty-state">
                            <h3>No Internships Found</h3>
                            <p>Try adjusting your filters or search query.</p>
                        </div>
                    )}

                    {!loading && !error && internships.length > 0 && (
                        <>
                            <div className="internships-grid">
                                {internships.map(internship => (
                                    <InternshipCard key={internship._id} internship={internship} />
                                ))}
                            </div>
                            
                            {totalPages > 1 && (
                                <div className="pagination">
                                    <button 
                                        disabled={page === 1}
                                        onClick={() => dispatch(setPage(page - 1))}
                                    >
                                        Previous
                                    </button>
                                    <span>Page {page} of {totalPages}</span>
                                    <button 
                                        disabled={page === totalPages}
                                        onClick={() => dispatch(setPage(page + 1))}
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </main>
            </div>
        </div>
    );
};

export default InternshipListings;
