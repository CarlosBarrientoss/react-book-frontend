import React from 'react';

const ViewToggle = ({ viewMode, setViewMode }) => {
    return (
        <div className="toggle-btns">
            <div className="d-flex justify-content-end">
                <button
                    className={`btn btn-outline-secondary ${viewMode === "list" ? "active" : ""}`}
                    onClick={() => setViewMode("list")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="icon" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <line x1="8" y1="6" x2="21" y2="6"></line>
                        <line x1="8" y1="12" x2="21" y2="12"></line>
                        <line x1="8" y1="18" x2="21" y2="18"></line>
                        <line x1="3" y1="6" x2="3" y2="6"></line>
                        <line x1="3" y1="12" x2="3" y2="12"></line>
                        <line x1="3" y1="18" x2="3" y2="18"></line>
                    </svg>
                </button>
                <button
                    className={`btn btn-outline-secondary ${viewMode === "grid" ? "active" : ""}`}
                    onClick={() => setViewMode("grid")}
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="icon" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <rect x="3" y="3" width="7" height="7"></rect>
                        <rect x="14" y="3" width="7" height="7"></rect>
                        <rect x="14" y="14" width="7" height="7"></rect>
                        <rect x="3" y="14" width="7" height="7"></rect>
                    </svg>
                </button>
            </div>
        </div>
    );
}
export default ViewToggle;
