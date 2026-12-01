import { Outlet, useLocation } from 'react-router-dom';
import  Nav from './Nav';
import  Footer  from './Footer';

export function Layout() {
    const { pathname } = useLocation();

    return (
        <div className="app-layout">
            {pathname !== '/login' && <Nav />}
            <main>
                {/* Emplacement dynamique des pages */}
                <Outlet />
            </main>
            <Footer />
        </div>
    );
}

export default Layout;