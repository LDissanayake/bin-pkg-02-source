import React, { useEffect, useState } from 'react'
import { Flex, MantineProvider, Text } from '@mantine/core';
import AdminBar from './components/AdminBar';
import ReactDOM from 'react-dom';
import Home from './components/Home';

import './components/css/styles.css';


function App() {

    const [renderedComponents, setRenderedComponents] = useState([]);

    useEffect(() => {
        // Define a function to encapsulate the logic
        const renderComponents = () => {
            const componentArray = [];
            const element = document.querySelector('[data-js]');
            if (element) {
                const contentType = element.getAttribute('data-content');

                // Map content types to components
                const componentMap = {
                    home: Home,
                    // Add more mappings as needed
                };

                // Get the corresponding component or a fallback component
                const SelectedComponent = componentMap[contentType] || (() => <div></div>);
                componentArray.push(ReactDOM.createPortal(<SelectedComponent />, element));
            }

            // Set the rendered components state
            setRenderedComponents(componentArray);
        };

        // Call the function to render components
        renderComponents();

        // Cleanup function if needed
        return () => {
            // Clean up or unmount logic if needed
        };
    }, []); // Empty dependency array ensures this runs once on mount

    return (
        <MantineProvider
            theme={{ }
            }
            classNamesPrefix='addi'
            defaultColorScheme="light"
        >
            {/* <AdminBar /> */}
            {renderedComponents}
        </MantineProvider>
    )
}

export default App
