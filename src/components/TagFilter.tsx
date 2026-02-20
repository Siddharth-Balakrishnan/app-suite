import React from 'react';

interface TagFilterProps {
    tags: string[];
    selectedTags: string[];
    onToggle: (tag: string) => void;
}

const TagFilter: React.FC<TagFilterProps> = ({ tags, selectedTags, onToggle }) => {
    return (
        <div className="flex flex-wrap gap-2 py-4">
            {tags.map((tag) => {
                const isSelected = selectedTags.includes(tag);
                return (
                    <button
                        key={tag}
                        onClick={() => onToggle(tag)}
                        className={`rounded-full px-3 py-1 text-xs font-medium transition-colors ${isSelected
                                ? 'bg-gray-800 text-white hover:bg-gray-700'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                    >
                        {tag}
                    </button>
                );
            })}
        </div>
    );
};

export default React.memo(TagFilter);
