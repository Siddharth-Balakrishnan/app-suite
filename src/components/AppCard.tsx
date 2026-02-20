import React from 'react';
import { Lock } from 'lucide-react';
import type { AppData } from '../types';

interface AppCardProps {
    app: AppData;
    onClick: (app: AppData) => void;
}

const AppCard: React.FC<AppCardProps> = ({ app, onClick }) => {
    return (
        <div
            onClick={() => onClick(app)}
            className="group flex cursor-pointer flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-gray-300 hover:shadow-md h-full"
        >
            <div className="flex items-start justify-between">
                <h3 className="text-base font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    {app.name}
                </h3>
                {app.private && <Lock className="h-4 w-4 text-gray-400" />}
            </div>
            <p className="mt-2 text-sm text-gray-500 flex-grow">{app.description}</p>
            <div className="mt-4 flex flex-wrap gap-1.5">
                {app.tags.map((tag) => (
                    <span
                        key={tag}
                        className="inline-flex items-center rounded-md bg-gray-100 px-2 py-1 text-xs font-medium text-gray-600"
                    >
                        {tag}
                    </span>
                ))}
            </div>
        </div>
    );
};

export default React.memo(AppCard);
