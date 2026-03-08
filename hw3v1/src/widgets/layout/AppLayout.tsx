import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';

export function AppLayout() {
    return (
        <div className="layout">
            <aside className="sidebar">
                <Sidebar />
            </aside>

            <div>
                <header className="header">
                    <Header />
                </header>

                <main className="content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}