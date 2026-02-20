import React, { useState, useEffect, useRef } from 'react';
import type { AppData } from '../types';
import { Lock, X } from 'lucide-react';

interface PinModalProps {
    isOpen: boolean;
    app: AppData | null;
    onClose: () => void;
    onSuccess: () => void;
}

const PinModal: React.FC<PinModalProps> = ({ isOpen, app, onClose, onSuccess }) => {
    const [pin, setPin] = useState('');
    const [error, setError] = useState('');
    const inputRef = useRef<HTMLInputElement>(null);

    useEffect(() => {
        if (isOpen) {
            setPin('');
            setError('');
            setTimeout(() => inputRef.current?.focus(), 10);
        }
    }, [isOpen]);

    if (!isOpen || !app) return null;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (pin === app.pin) {
            onSuccess();
            onClose();
        } else {
            setError('Incorrect PIN. Please try again.');
            setPin('');
            inputRef.current?.focus();
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="relative w-full max-w-sm rounded-xl bg-white p-6 shadow-xl">
                <button
                    onClick={onClose}
                    className="absolute right-4 top-4 text-gray-400 hover:text-gray-600"
                >
                    <X className="h-5 w-5" />
                </button>
                <div className="mb-4 flex flex-col items-center text-center">
                    <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-blue-50">
                        <Lock className="h-6 w-6 text-blue-600" />
                    </div>
                    <h3 className="text-lg font-semibold text-gray-900">Protected App</h3>
                    <p className="mt-1 text-sm text-gray-500">
                        Enter PIN to access <span className="font-medium text-gray-800">{app.name}</span>
                    </p>
                </div>
                <form onSubmit={handleSubmit}>
                    <div>
                        <input
                            ref={inputRef}
                            type="password"
                            value={pin}
                            onChange={(e) => setPin(e.target.value)}
                            className="mt-1 block w-full rounded-lg border border-gray-300 px-3 py-2 text-center text-lg tracking-widest focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500"
                            placeholder="••••"
                            maxLength={10}
                        />
                    </div>
                    {error && <p className="mt-2 text-center text-sm text-red-600">{error}</p>}
                    <button
                        type="submit"
                        className="mt-4 w-full rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-gray-900 focus:ring-offset-2"
                    >
                        Unlock
                    </button>
                </form>
            </div>
        </div>
    );
};

export default PinModal;
