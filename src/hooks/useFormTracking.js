import { useState, useEffect } from 'react';

/**
 * Custom hook to track form changes
 * Used for Quick Logic Task: Disable save button unless form data changes
 * 
 * @param {Object} initialData - Initial form data
 * @returns {Object} { hasChanges, trackChange, resetTracking }
 */
export const useFormTracking = (initialData) => {
  const [initialState, setInitialState] = useState(JSON.stringify(initialData));
  const [currentState, setCurrentState] = useState(JSON.stringify(initialData));

  useEffect(() => {
    setInitialState(JSON.stringify(initialData));
    setCurrentState(JSON.stringify(initialData));
  }, [initialData]);

  const trackChange = (newData) => {
    setCurrentState(JSON.stringify(newData));
  };

  const resetTracking = (newData) => {
    const dataStr = JSON.stringify(newData || initialData);
    setInitialState(dataStr);
    setCurrentState(dataStr);
  };

  const hasChanges = initialState !== currentState;

  return { hasChanges, trackChange, resetTracking };
};

/**
 * Custom hook to warn before leaving page with unsaved changes
 * Quick Logic Task: Warn user before closing tab if there are unsaved changes
 * 
 * @param {boolean} hasUnsavedChanges - Whether there are unsaved changes
 */
export const useUnsavedChangesWarning = (hasUnsavedChanges) => {
  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault();
        e.returnValue = 'You have unsaved changes. Are you sure you want to leave?';
        return e.returnValue;
      }
    };

    window.addEventListener('beforeunload', handleBeforeUnload);

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload);
    };
  }, [hasUnsavedChanges]);
};
