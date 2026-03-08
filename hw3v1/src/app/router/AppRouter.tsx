import { Suspense, lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';

import { RequireAuth } from '@/features/auth/routeGuards/RequireAuth';
import { RequireGuest } from '@/features/auth/routeGuards/RequireGuest';
import { AppLayout } from '@/widgets/layout/AppLayout';
import { PageLoader } from '@/shared/ui/PageLoader';
import { PATHS } from '@/shared/lib/router/paths';

const LoginPage = lazy(() => import('@/pages/login/LoginPage'));
const RegisterPage = lazy(() => import('@/pages/register/RegisterPage'));

const DashboardPage = lazy(() => import('@/pages/dashboard/DashboardPage'));
const ProductsPage = lazy(() => import('@/pages/products/ProductsPage'));
const ProductDetailsPage = lazy(() => import('@/pages/productDetails/ProductDetailsPage'));
const ProfilePage = lazy(() => import('@/pages/profile/ProfilePage'));
const SettingsPage = lazy(() => import('@/pages/settings/SettingsPage'));
const LogoutPage = lazy(() => import('@/pages/logout/LogoutPage'));
const NotFoundPage = lazy(() => import('@/pages/notFound/NotFoundPage'));

export function AppRouter() {
    return (
        <BrowserRouter>
            <Suspense fallback={<PageLoader />}>
                <Routes>
                    {/* Public */}
                    <Route element={<RequireGuest />}>
                        <Route path={PATHS.login} element={<LoginPage />} />
                        <Route path={PATHS.register} element={<RegisterPage />} />
                    </Route>

                    {/* Private */}
                    <Route element={<RequireAuth />}>
                        <Route element={<AppLayout />}>
                            <Route index element={<DashboardPage />} />
                            <Route path={PATHS.products} element={<ProductsPage />} />
                            <Route path={PATHS.productDetails} element={<ProductDetailsPage />} />
                            <Route path={PATHS.profile} element={<ProfilePage />} />
                            <Route path={PATHS.settings} element={<SettingsPage />} />
                            <Route path={PATHS.logout} element={<LogoutPage />} />
                        </Route>
                    </Route>

                    {/* Redirects */}
                    <Route path="/" element={<Navigate to="/" replace />} />
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}