import React, { useState, useEffect } from 'react';
import { useSiteConfig } from '../contexts/SiteContext';
import { SiteConfig } from '../config/siteConfig';

interface AdminPageProps {
  onNavigateToHome: () => void;
}

const AdminPage: React.FC<AdminPageProps> = ({ onNavigateToHome }) => {
  const { config, setConfig } = useSiteConfig();
  const [localConfig, setLocalConfig] = useState<SiteConfig>(config);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saving' | 'saved'>('idle');

  useEffect(() => {
    setLocalConfig(config);
  }, [config]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLocalConfig(prev => ({ ...prev, [name]: value }));
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, field: keyof SiteConfig, index?: number) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          const result = event.target.result as string;
          if (index !== undefined && Array.isArray(localConfig[field])) {
            const newArray = [...(localConfig[field] as any[])];
            if (typeof newArray[index] === 'object' && newArray[index] !== null) {
                // This handles both hero (image) and gallery (src) properties
                if('image' in newArray[index]) newArray[index].image = result;
                if('src' in newArray[index]) newArray[index].src = result;
            } else {
                 newArray[index] = result;
            }
            setLocalConfig(prev => ({ ...prev, [field]: newArray }));
          } else {
            setLocalConfig(prev => ({ ...prev, [field]: result }));
          }
        }
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveStatus('saving');
    setConfig(localConfig);
    setTimeout(() => {
        setSaveStatus('saved');
        setTimeout(() => setSaveStatus('idle'), 2000);
    }, 1000);
  };
  
  const handleBackClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
      e.preventDefault();
      onNavigateToHome();
  }

  if (!localConfig) return <div>Loading...</div>;

  return (
    <div className="bg-gray-100 min-h-screen font-sans">
      <header className="bg-white shadow">
          <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 flex justify-between items-center">
              <h1 className="text-3xl font-bold text-gray-900">Admin Panel</h1>
              <a href="#" onClick={handleBackClick} className="text-sm text-amber-600 hover:underline">← Back to Site</a>
          </div>
      </header>
      <main>
        <div className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
          <form onSubmit={handleSubmit} className="space-y-8">
            
            {/* General Settings */}
            <div className="bg-white shadow sm:rounded-lg p-6">
              <h2 className="text-xl font-semibold mb-4">General Settings</h2>
              <div className="grid grid-cols-1 gap-6">
                <div>
                  <label htmlFor="agencyName" className="block text-sm font-medium text-gray-700">Agency Title</label>
                  <input type="text" name="agencyName" id="agencyName" value={localConfig.agencyName} onChange={handleInputChange} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm py-2 px-3 focus:outline-none focus:ring-amber-500 focus:border-amber-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Logo</label>
                  <div className="mt-1 flex items-center gap-4">
                    <img src={localConfig.logo} alt="Current Logo" className="h-12 w-12 object-contain bg-gray-200 p-1 rounded"/>
                    <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'logo')} className="text-sm"/>
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Images */}
            <div className="bg-white shadow sm:rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Hero Section Images</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {localConfig.heroSlides.map((slide, index) => (
                        <div key={index}>
                            <label className="block text-sm font-medium text-gray-700 mb-1">Slide {index + 1}</label>
                             <img src={slide.image} alt={`Slide ${index+1}`} className="w-full h-32 object-cover rounded mb-2"/>
                             <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'heroSlides', index)} className="text-sm w-full"/>
                        </div>
                    ))}
                </div>
            </div>

             {/* Gallery Images */}
            <div className="bg-white shadow sm:rounded-lg p-6">
                <h2 className="text-xl font-semibold mb-4">Gallery Images</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {localConfig.galleryItems.map((item, index) => (
                        <div key={index}>
                            <label className="block text-sm font-medium text-gray-700 mb-1 truncate">{item.title}</label>
                             <img src={item.src} alt={item.title} className="w-full h-40 object-cover rounded mb-2"/>
                             <input type="file" accept="image/*" onChange={(e) => handleFileChange(e, 'galleryItems', index)} className="text-sm w-full"/>
                        </div>
                    ))}
                </div>
            </div>

            {/* Save Button */}
            <div className="flex justify-end sticky bottom-6 pr-0 sm:pr-6 lg:pr-8">
                <button type="submit" className="px-6 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-slate-900 bg-amber-500 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 transition-all">
                  {saveStatus === 'saving' ? 'Saving...' : saveStatus === 'saved' ? 'Saved!' : 'Save Changes'}
                </button>
            </div>

          </form>
        </div>
      </main>
    </div>
  );
};

export default AdminPage;