import React, { useState, useMemo, useCallback } from 'react';
import appsData from './data/apps.json';
import type { AppData } from './types';
import AppCard from './components/AppCard';
import SearchBar from './components/SearchBar';
import TagFilter from './components/TagFilter';
import PinModal from './components/PinModal';

const App: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [targetApp, setTargetApp] = useState<AppData | null>(null);

  const apps = useMemo(() => appsData as AppData[], []);

  const allTags = useMemo(() => {
    const tags = new Set<string>();
    apps.forEach((app) => app.tags.forEach((tag) => tags.add(tag)));
    return Array.from(tags).sort();
  }, [apps]);

  const toggleTag = useCallback((tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  }, []);

  const filteredApps = useMemo(() => {
    return apps.filter((app) => {
      const matchesSearch =
        searchQuery === '' ||
        app.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        app.description.toLowerCase().includes(searchQuery.toLowerCase());

      const matchesTags =
        selectedTags.length === 0 ||
        app.tags.some((tag) => selectedTags.includes(tag));

      return matchesSearch && matchesTags;
    });
  }, [apps, searchQuery, selectedTags]);

  const handleAppClick = useCallback((app: AppData) => {
    if (app.private) {
      setTargetApp(app);
      setPinModalOpen(true);
    } else {
      window.open(app.url, '_blank', 'noopener,noreferrer');
    }
  }, []);

  const handlePinSuccess = useCallback(() => {
    if (targetApp) {
      window.open(targetApp.url, '_blank', 'noopener,noreferrer');
    }
  }, [targetApp]);

  return (
    <div className="min-h-screen w-full bg-background flex flex-col">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8 flex-grow">
        <header className="mb-8 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center">
            <h1 className="text-xl font-bold tracking-tight text-gray-900">
              Siddharth Apps
            </h1>
          </div>
          <div className="w-full md:max-w-md">
            <SearchBar value={searchQuery} onChange={setSearchQuery} />
          </div>
        </header>

        <main>
          <div className="mb-6">
            <TagFilter
              tags={allTags}
              selectedTags={selectedTags}
              onToggle={toggleTag}
            />
          </div>

          {filteredApps.length === 0 ? (
            <div className="py-12 text-center text-sm text-gray-500">
              No apps found matching your criteria.
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
              {filteredApps.map((app) => (
                <div key={app.id}>
                  <AppCard app={app} onClick={handleAppClick} />
                </div>
              ))}
            </div>
          )}
        </main>
      </div>

      <PinModal
        isOpen={pinModalOpen}
        app={targetApp}
        onClose={() => setPinModalOpen(false)}
        onSuccess={handlePinSuccess}
      />
    </div>
  );
};

export default App;
