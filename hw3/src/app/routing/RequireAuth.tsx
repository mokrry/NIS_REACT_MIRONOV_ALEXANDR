import { Navigate, Outlet, useLocation } from 'react-router-dom';

import { useAppSelector } from '@/shared/lib/hooks/redux';
import { selectIsAuthenticated } from '@/features/auth/model/selectors';

export function RequireAuth() {
    const isAuth = useAppSelector(selectIsAuthenticated);
    const location = useLocation();

    if (!isAuth) {
        return <Navigate to="/login" replace state={{ from: location.pathname }} />;
    }

    return <Outlet />;
}