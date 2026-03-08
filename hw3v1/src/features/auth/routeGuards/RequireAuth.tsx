import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { selectIsAuth } from '@/entities/auth/model/selectors';
import { PATHS } from '@/shared/lib/router/paths';

export function RequireAuth() {
    const isAuth = useAppSelector(selectIsAuth);
    const location = useLocation();

    if (!isAuth) {
        return <Navigate to={PATHS.login} replace state={{ from: location }} />;
    }

    return <Outlet />;
}