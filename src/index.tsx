import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';

// Make sure this script runs after the DOM is fully loaded
document.addEventListener('DOMContentLoaded', function() {
  // Create a new div element
  const newDiv = document.createElement('div');
  newDiv.id = 'react-root'; // Optionally set an id for the new div

  // Prepend the new div to #wpbody-content
  const wpbodyContent = document.getElementById('wpbody-content');
  if (wpbodyContent) {
      wpbodyContent.insertBefore(newDiv, wpbodyContent.firstChild);

      // Create the root for your React app
      const root = createRoot(newDiv);
      if (root) {
          root.render(
              <React.StrictMode>
                  <App />
              </React.StrictMode>
          );
      }
  }
});
