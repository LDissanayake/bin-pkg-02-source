// global.d.ts
export {};

declare global {
  namespace React {
    // Add any custom React definitions here if needed
  }

  namespace ReactDOM {
    interface Root {
      render: (element: React.ReactNode) => void;
    }
  }

  interface Window {
    undo: () => void;
    redo: () => void;
    addifect_admin_app_data: {
      t: string;
    };
  }
}
