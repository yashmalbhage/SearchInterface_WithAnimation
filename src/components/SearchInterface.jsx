import React, { useState, useEffect } from 'react';
import { Search, Settings, FileText, Users, MessageCircle, List, Play, Folder, FileImage } from 'lucide-react';

// Search Input Component
const SearchInput = ({ searchQuery, setSearchQuery, onClear }) => (
  <div className="p-6 border-b border-gray-100">
    <div className="flex items-center gap-4">
      <div className="flex items-center flex-1 gap-3">
        <Search className="w-6 h-6 text-gray-400 flex-shrink-0 transition-colors duration-300" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search..."
          className="flex-1 text-lg font-medium text-gray-900 placeholder-gray-400 outline-none bg-transparent transition-all duration-300 focus:placeholder-gray-300"
        />
      </div>
      {searchQuery && (
        <button 
          onClick={onClear}
          className="text-gray-600 hover:text-gray-800 font-medium transition-all duration-300 hover:scale-105 animate-fade-in"
        >
          Clear
        </button>
      )}
    </div>
  </div>
);

// Filter Tabs Component
const FilterTabs = ({ counts, showFilterDropdown, setShowFilterDropdown, selectedFilters, onToggleFilter }) => (
  <div className="px-6 py-4 border-b border-gray-100 transition-all duration-500 animate-slide-down">
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-6">
        <button className="flex items-center gap-2 text-gray-900 font-medium border-b-2 border-gray-900 pb-1 transition-all duration-300 hover:border-blue-600">
          All
          <span className="text-gray-500 font-normal animate-counter">{counts.all}</span>
        </button>
        <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-gray-700 transition-all duration-300 hover:scale-105">
          <FileText className="w-4 h-4 transition-transform duration-300" />
          Files
          <span className="text-gray-400 font-normal animate-counter">{counts.files}</span>
        </button>
        <button className="flex items-center gap-2 text-gray-500 font-medium hover:text-gray-700 transition-all duration-300 hover:scale-105">
          <Users className="w-4 h-4 transition-transform duration-300" />
          People
          <span className="text-gray-400 font-normal animate-counter">{counts.people}</span>
        </button>
      </div>
      
      <FilterDropdown 
        isOpen={showFilterDropdown}
        onToggle={() => setShowFilterDropdown(!showFilterDropdown)}
        selectedFilters={selectedFilters}
        onToggleFilter={onToggleFilter}
      />
    </div>
  </div>
);

// Filter Dropdown Component
const FilterDropdown = ({ isOpen, onToggle, selectedFilters, onToggleFilter }) => (
  <div className="relative">
    <button 
      onClick={onToggle}
      className={`p-2 hover:bg-gray-100 rounded-lg transition-all duration-300 hover:scale-110 ${
        isOpen ? 'rotate-180 bg-gray-100' : ''
      }`}
    >
      <Settings className="w-5 h-5 text-gray-600 transition-transform duration-300" />
    </button>
    
    {isOpen && (
      <div className="absolute right-0 top-12 bg-white rounded-xl shadow-lg border border-gray-200 p-3 min-w-[200px] z-10 animate-dropdown-enter">
        <div className="space-y-3">
          <FilterToggle 
            icon={<FileText className="w-4 h-4 text-gray-600" />}
            label="Files"
            isActive={selectedFilters.files}
            onToggle={() => onToggleFilter('files')}
          />
          
          <FilterToggle 
            icon={<Users className="w-4 h-4 text-gray-600" />}
            label="People"
            isActive={selectedFilters.people}
            onToggle={() => onToggleFilter('people')}
          />
          
          <FilterToggle 
            icon={<MessageCircle className="w-4 h-4 text-gray-600" />}
            label="Chats"
            isActive={false}
            disabled={true}
          />
          
          <FilterToggle 
            icon={<List className="w-4 h-4 text-gray-600" />}
            label="Lists"
            isActive={false}
            disabled={true}
          />
        </div>
      </div>
    )}
  </div>
);

// Filter Toggle Component
const FilterToggle = ({ icon, label, isActive, onToggle, disabled = false }) => (
  <div className={`flex items-center justify-between p-2 rounded-lg transition-colors duration-200 ${
    disabled ? 'opacity-50' : 'hover:bg-gray-50'
  }`}>
    <div className="flex items-center gap-2">
      {icon}
      <span className="text-sm font-medium text-gray-700">{label}</span>
    </div>
    <button
      onClick={onToggle}
      disabled={disabled}
      className={`w-11 h-6 rounded-full transition-all duration-300 relative ${
        isActive ? 'bg-gray-900' : 'bg-gray-300'
      } ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}`}
    >
      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-transform duration-300 ${
        isActive ? 'translate-x-6' : 'translate-x-1'
      }`}></div>
    </button>
  </div>
);

// Loading Component
const LoadingSpinner = () => (
  <div className="p-8 text-center">
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <div className="w-8 h-8 border-2 border-gray-300 rounded-full animate-spin"></div>
        <div className="absolute top-0 left-0 w-8 h-8 border-2 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
      <p className="text-gray-500 animate-pulse">Searching...</p>
    </div>
  </div>
);

// Avatar Component
const Avatar = ({ src, alt, statusColor, isActive }) => (
  <div className="relative flex-shrink-0">
    <img 
      src={src} 
      alt={alt}
      className="w-10 h-10 rounded-full object-cover transition-transform duration-300 group-hover:scale-110 group-hover:shadow-lg"
    />
    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
      statusColor === 'red' ? 'bg-red-500' : 
      statusColor === 'yellow' ? 'bg-yellow-500' : 
      statusColor === 'green' ? 'bg-green-500' : 'bg-gray-300'
    } animate-pulse-subtle`}></div>
  </div>
);

// File Icon Component
const FileIcon = ({ type, icon }) => {
  const getIconComponent = () => {
    if (type === 'folder') return <Folder className="w-5 h-5 text-gray-400" />;
    if (icon === 'video') return <Play className="w-5 h-5 text-gray-400" />;
    return <FileImage className="w-5 h-5 text-gray-400" />;
  };

  return (
    <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center transition-all duration-300 group-hover:bg-gray-200 group-hover:scale-110">
      {getIconComponent()}
    </div>
  );
};

// Result Item Component
const ResultItem = ({ item, index, showResults }) => (
  <div 
    className={`flex items-center gap-4 p-3 hover:bg-gray-50 rounded-lg transition-all duration-300 group cursor-pointer transform hover:scale-[1.02] ${
      showResults ? 'animate-slide-in-up opacity-100' : 'opacity-0'
    }`}
    style={{
      animationDelay: `${index * 100}ms`,
      animationFillMode: 'both'
    }}
  >
    {item.type === 'person' ? (
      <Avatar 
        src={item.avatar}
        alt={item.name}
        statusColor={item.statusColor}
        isActive={item.isActive}
      />
    ) : (
      <FileIcon type={item.type} icon={item.icon} />
    )}
    
    <div className="flex-1 min-w-0">
      <div className="font-medium text-gray-900 truncate group-hover:text-blue-600 transition-colors duration-300">
        {item.name}
        {item.fileCount && (
          <span className="ml-2 text-sm font-normal text-gray-500 group-hover:text-blue-400 transition-colors duration-300">
            {item.fileCount}
          </span>
        )}
      </div>
      <div className="text-sm text-gray-500 truncate group-hover:text-gray-700 transition-colors duration-300">
        {item.status || `${item.location} • ${item.time}`}
      </div>
    </div>
  </div>
);

// Results Container Component
const ResultsContainer = ({ searchQuery, isSearching, filteredResults, showResults }) => {
  if (!searchQuery) {
    return (
      <div className="p-8 text-center text-gray-400 animate-fade-in">
        Start typing to search...
      </div>
    );
  }

  if (isSearching) {
    return <LoadingSpinner />;
  }

  if (filteredResults.length === 0) {
    return (
      <div className="p-8 text-center text-gray-500 animate-fade-in">
        No results found for "{searchQuery}"
      </div>
    );
  }

  return (
    <div className="p-4 space-y-1">
      {filteredResults.map((item, index) => (
        <ResultItem 
          key={item.id} 
          item={item} 
          index={index} 
          showResults={showResults}
        />
      ))}
    </div>
  );
};

// Main Search Interface Component
const SearchInterface = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterDropdown, setShowFilterDropdown] = useState(false);
  const [selectedFilters, setSelectedFilters] = useState({
    files: true,
    people: true,
    chats: false,
    lists: false
  });
  const [isSearching, setIsSearching] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [currentResults, setCurrentResults] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);

  // Mock search data
  const searchData = [
    {
      id: 1,
      type: 'person',
      name: 'Caroline Dribsson',
      status: 'Unactivated',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=40&h=40&fit=crop&crop=face',
      statusColor: 'red',
      isActive: false
    },
    {
      id: 2,
      type: 'person',
      name: 'Adam Cadribean',
      status: 'Active 1w ago',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      statusColor: 'yellow',
      isActive: true
    },
    {
      id: 3,
      type: 'file',
      name: 'final_dribbble_presentation.jpg',
      location: 'in Presentations',
      time: 'Edited 1w ago',
      icon: 'image'
    },
    {
      id: 4,
      type: 'person',
      name: 'Margareth Cendribgssen',
      status: 'Active 1w ago',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      statusColor: 'yellow',
      isActive: true
    },
    {
      id: 5,
      type: 'file',
      name: 'dribbble_animation.avi',
      location: 'in Videos',
      time: 'Added 1y ago',
      icon: 'video'
    },
    {
      id: 6,
      type: 'folder',
      name: 'Dribbble Folder',
      location: 'in Projects',
      time: 'Edited 2m ago',
      fileCount: '12 Files'
    }
  ];

  const randSearchData = [
    {
      id: 1,
      type: 'person',
      name: 'Randall Johnsson',
      status: 'Active now',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      statusColor: 'green',
      isActive: true
    },
    {
      id: 2,
      type: 'folder',
      name: 'Random Michal Folder',
      location: 'in Photos',
      time: 'Edited 12m ago',
      fileCount: '12 Files'
    },
    {
      id: 3,
      type: 'file',
      name: 'crative_file_frandkies.jpg',
      location: 'in Photos/Assets',
      time: 'Edited 12m ago',
      icon: 'image'
    },
    {
      id: 4,
      type: 'person',
      name: 'Kristinge Karand',
      status: 'Active 2d ago',
      avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=40&h=40&fit=crop&crop=face',
      statusColor: 'yellow',
      isActive: true
    },
    {
      id: 5,
      type: 'file',
      name: 'files_krande_michelle.avi',
      location: 'in Videos',
      time: 'Added 12m ago',
      icon: 'video'
    }
  ];

  // Search logic
  useEffect(() => {
    if (searchQuery.length > 0) {
      setIsSearching(true);
      setShowResults(false);
      
      const searchTimeout = setTimeout(() => {
        if (searchQuery.toLowerCase().includes('dribl') || searchQuery.toLowerCase().includes('drib')) {
          setCurrentResults(searchData);
        } else if (searchQuery.toLowerCase().includes('rand')) {
          setCurrentResults(randSearchData);
        } else {
          setCurrentResults([]);
        }
        setIsSearching(false);
        setShowResults(true);
      }, 800);
      
      return () => clearTimeout(searchTimeout);
    } else {
      setCurrentResults([]);
      setIsSearching(false);
      setShowResults(false);
    }
  }, [searchQuery]);

  // Filter logic
  useEffect(() => {
    let filtered = currentResults;
    
    if (!selectedFilters.files && !selectedFilters.people) {
      filtered = [];
    } else if (!selectedFilters.files) {
      filtered = currentResults.filter(item => item.type === 'person');
    } else if (!selectedFilters.people) {
      filtered = currentResults.filter(item => item.type === 'file' || item.type === 'folder');
    }
    
    setFilteredResults(filtered);
  }, [currentResults, selectedFilters]);

  // Get counts for filters
  const getCounts = (results) => {
    const all = results.length;
    const files = results.filter(item => item.type === 'file' || item.type === 'folder').length;
    const people = results.filter(item => item.type === 'person').length;
    return { all, files, people };
  };

  const counts = getCounts(currentResults);

  const handleClear = () => {
    setSearchQuery('');
  };

  const handleToggleFilter = (filterName) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filterName]: !prev[filterName]
    }));
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-start justify-center pt-20">
      <div className="w-full max-w-lg">
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden animate-modal-enter">
          <SearchInput 
            searchQuery={searchQuery}
            setSearchQuery={setSearchQuery}
            onClear={handleClear}
          />

          {searchQuery && (
            <FilterTabs 
              counts={counts}
              showFilterDropdown={showFilterDropdown}
              setShowFilterDropdown={setShowFilterDropdown}
              selectedFilters={selectedFilters}
              onToggleFilter={handleToggleFilter}
            />
          )}

          <div className="max-h-96 overflow-y-auto">
            <ResultsContainer 
              searchQuery={searchQuery}
              isSearching={isSearching}
              filteredResults={filteredResults}
              showResults={showResults}
            />
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes modal-enter {
          from {
            opacity: 0;
            transform: translateY(-20px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes slide-in-up {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes slide-down {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes dropdown-enter {
          from {
            opacity: 0;
            transform: translateY(-10px) scale(0.95);
          }
          to {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fade-in {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes counter {
          from {
            transform: scale(0.8);
          }
          to {
            transform: scale(1);
          }
        }

        @keyframes pulse-subtle {
          0%, 100% {
            transform: scale(1);
          }
          50% {
            transform: scale(1.1);
          }
        }

        .animate-modal-enter {
          animation: modal-enter 0.6s ease-out;
        }

        .animate-slide-in-up {
          animation: slide-in-up 0.6s ease-out;
        }

        .animate-slide-down {
          animation: slide-down 0.4s ease-out;
        }

        .animate-dropdown-enter {
          animation: dropdown-enter 0.3s ease-out;
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }

        .animate-counter {
          animation: counter 0.3s ease-out;
        }

        .animate-pulse-subtle {
          animation: pulse-subtle 2s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default SearchInterface;