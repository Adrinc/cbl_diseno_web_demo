import { BrowserRouter } from 'react-router-dom'
import { LangProvider } from '../../data/signals';

import NavBar from './NavBar';

function RoterLinks({ demoMode = false }) {
  return (
    <LangProvider>
      <BrowserRouter>

        <NavBar demoMode={demoMode} />


        
      </BrowserRouter>
    </LangProvider>
  );
}

export default RoterLinks;