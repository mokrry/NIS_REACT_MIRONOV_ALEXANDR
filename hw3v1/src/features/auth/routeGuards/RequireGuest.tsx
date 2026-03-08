import { Navigate, Outlet } from 'react-router-dom';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { selectIsAuth } from '@/entities/auth/model/selectors';

export function RequireGuest() {
    const isAuth = useAppSelector(selectIsAuth);
    if (isAuth) return <Navigate to="/" replace />;
    return <Outlet />;
}