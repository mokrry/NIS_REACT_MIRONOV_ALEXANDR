import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate, useSearchParams } from 'react-router-dom';

import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { Card } from '@/shared/ui/Card';
import { Alert } from '@/shared/ui/Alert';
import { EmptyState } from '@/shared/ui/EmptyState';

import { useDebouncedValue } from '@/shared/lib/hooks/useDebouncedValue';
import { useGetProductsQuery } from '@/entities/product/api/productApi';
import { selectPageSize } from '@/entities/settings/model/selectors';
import { useAppSelector } from '@/shared/lib/hooks/useAppSelector';
import { getApiErrorMessage } from '@/shared/lib/api/getApiErrorMessage';

function clampPage(p: number) {
    if (Number.isNaN(p) || p < 1) return 1;
    return p;
}

export default function ProductsPage() {
    const { t } = useTranslation();
    const navigate = useNavigate();
    const pageSize = useAppSelector(selectPageSize);

    const [searchParams, setSearchParams] = useSearchParams();
    const qParam = searchParams.get('q') ?? '';
    const pageParam = clampPage(Number(searchParams.get('page') ?? '1'));

    const [qInput, setQInput] = useState(qParam);
    const qDebounced = useDebouncedValue(qInput, 400);

    // когда дебаунс поменялся — пишем в URL и сбрасываем page
    useMemo(() => {
        const next = new URLSearchParams(searchParams);
        if (qDebounced.trim().length > 0) next.set('q', qDebounced.trim());
        else next.delete('q');
        next.set('page', '1');
        setSearchParams(next, { replace: true });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [qDebounced]);

    const page = pageParam;
    const skip = (page - 1) * pageSize;

    const { data, isLoading, error } = useGetProductsQuery({
        q: qParam,
        limit: pageSize,
        skip,
    });

    const total = data?.total ?? 0;
    const totalPages = Math.max(1, Math.ceil(total / pageSize));

    const canPrev = page > 1;
    const canNext = page < totalPages;

    function goToPage(nextPage: number) {
        const next = new URLSearchParams(searchParams);
        next.set('page', String(clampPage(nextPage)));
        setSearchParams(next);
    }

    return (
        <div className="container">
            <h2 style={{ marginTop: 0 }}>{t('products.title')}</h2>

            <Card>
                <div className="grid" style={{ gridTemplateColumns: '1fr auto', alignItems: 'end' }}>
                    <label className="grid" style={{ gap: 6 }}>
                        <div className="small">{t('products.search')}</div>
                        <Input value={qInput} onChange={(e) => setQInput(e.target.value)} placeholder={t('products.search')} />
                    </label>

                    <div style={{ display: 'flex', gap: 8 }}>
                        <Button variant="ghost" disabled={!canPrev} onClick={() => goToPage(page - 1)}>
                            {t('products.pagination.prev')}
                        </Button>
                        <Button variant="ghost" disabled={!canNext} onClick={() => goToPage(page + 1)}>
                            {t('products.pagination.next')}
                        </Button>
                    </div>
                </div>

                <div style={{ marginTop: 10 }} className="small">
                    {t('products.pagination.page')} {page} / {totalPages} • total: {total}
                </div>

                <div style={{ marginTop: 14 }}>
                    {isLoading ? (
                        <div className="small">{t('products.loading')}</div>
                    ) : error ? (
                        <Alert>
                            {t('products.error')}: {getApiErrorMessage(error).message}
                        </Alert>
                    ) : (data?.products?.length ?? 0) === 0 ? (
                        <EmptyState title={t('products.empty')} />
                    ) : (
                        <table className="table">
                            <thead>
                            <tr>
                                <th>{t('products.table.title')}</th>
                                <th>{t('products.table.category')}</th>
                                <th>{t('products.table.price')}</th>
                                <th>{t('products.table.rating')}</th>
                            </tr>
                            </thead>
                            <tbody>
                            {data!.products.map((p) => (
                                <tr key={p.id}>
                                    <td>
                                        <button className="rowButton" onClick={() => navigate(`/products/${p.id}`)}>
                                            {p.title}
                                        </button>
                                    </td>
                                    <td>{p.category}</td>
                                    <td>${p.price}</td>
                                    <td>{p.rating}</td>
                                </tr>
                            ))}
                            </tbody>
                        </table>
                    )}
                </div>
            </Card>
        </div>
    );
}