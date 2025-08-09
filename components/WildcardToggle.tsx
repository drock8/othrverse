'use client';

import { useState } from 'react';
import { useUiStore } from '../lib/uiStore';
import { wildcards } from '../lib/wildcards';

export default function WildcardToggle() {
  const [isOpen, setIsOpen] = useState(false);
  const { forcedWildcardId, setForcedWildcardId } = useUiStore();

  const selectedWildcard = forcedWildcardId 
    ? wildcards.find(w => w.id === forcedWildcardId)
    : null;

  const handleSelect = (id: string | null) => {
    setForcedWildcardId(id);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full px-4 py-2 bg-gray-800 text-white rounded-lg hover:bg-gray-700 transition-colors border border-gray-600"
      >
        <span className="text-sm">
          {selectedWildcard ? selectedWildcard.label : 'Random Wildcard'}
        </span>
        <svg 
          className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
          fill="none" 
          stroke="currentColor" 
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
        </svg>
      </button>

      {isOpen && (
        <>
          {/* Backdrop */}
          <div 
            className="fixed inset-0 z-10" 
            onClick={() => setIsOpen(false)}
          />
          
          {/* Dropdown */}
          <div className="absolute top-full left-0 right-0 mt-1 bg-gray-800 border border-gray-600 rounded-lg shadow-lg z-20 max-h-60 overflow-y-auto">
            <button
              onClick={() => handleSelect(null)}
              className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-700 transition-colors ${
                !forcedWildcardId ? 'bg-gray-700 text-cyan-400' : 'text-white'
              }`}
            >
              <div className="font-medium">Random Wildcard</div>
              <div className="text-xs text-gray-400">Let the system choose</div>
            </button>
            
            <div className="border-t border-gray-600 my-1" />
            
            {wildcards.map((wildcard) => (
              <button
                key={wildcard.id}
                onClick={() => handleSelect(wildcard.id)}
                className={`w-full px-4 py-2 text-left text-sm hover:bg-gray-700 transition-colors ${
                  forcedWildcardId === wildcard.id ? 'bg-gray-700 text-cyan-400' : 'text-white'
                }`}
              >
                <div className="font-medium">{wildcard.label}</div>
                <div className="text-xs text-gray-400 truncate">
                  {wildcard.stylePrompt.slice(0, 50)}...
                </div>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
} 