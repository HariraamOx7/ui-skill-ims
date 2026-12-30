import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import { AppShell, KitProvider, FeedbackHost } from '../src/index';
import UiKitPage from './UiKitPage';
import './demo.css';

function Demo() {
  const [theme, setTheme] = useState(null);
  return <KitProvider namespace="ims-ui-kit-preview">
    <FeedbackHost />
    <AppShell nav={[{ label: 'UI kit', icon: 'dashboard', to: '/' }]} user={{ name: 'UI Kit' }} roleLabel="Design preview" currentPath="/" theme={theme} onThemeChange={setTheme}>
      <UiKitPage />
    </AppShell>
  </KitProvider>;
}
createRoot(document.getElementById('root')).render(<Demo />);
