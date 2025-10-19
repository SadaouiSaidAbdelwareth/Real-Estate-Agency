import React from 'react';

interface MatterportViewerProps {
    url: string;
}

const MatterportViewer: React.FC<MatterportViewerProps> = ({ url }) => {
    return (
        <iframe 
            width="100%" 
            height="100%" 
            src={`${url}&utm_source=hit-content-embed`} 
            frameBorder="0" 
            allowFullScreen 
            allow="vr"
        ></iframe>
    );
};

export default MatterportViewer;
