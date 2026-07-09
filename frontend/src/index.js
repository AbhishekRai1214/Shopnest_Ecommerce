import React from 'react';
import App from './App';
import ReactDOM from 'react-dom/client'; 
import './styles/global.css'
import {Provider} from 'react-redux';
import { AuthProvider } from './context/AuthContext';
import { NotificationProvider } from './context/NotificationContext';
import { store } from './redux/store';


const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
   <Provider store={store}>
    <NotificationProvider>
      <AuthProvider>
        <App />
       </AuthProvider>
     </NotificationProvider>
   </Provider>
    
);
