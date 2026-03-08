import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';

import { Card } from '@/shared/ui/Card';
import { Alert } from '@/shared/ui/Alert';
import { useGetProductByIdQuery } from '@/entities/product/api/productApi';
import { getApiErrorMessage } from '@/shared/lib/api/getApiErrorMessage';

export default function ProductDetailsPage() {
    const { t } = useTranslation();
    const params = useParams();
    const id = Number(params.id);

    const { data, isLoading, error } = useGetProductByIdQuery(id, { skip: Number.isNaN(id) });

    return (
        <div className="container">
            <div style={{ marginBottom: 10 }}>
                <Link className="small" to="/products">
                    ← {t('product.back')}
                </Link>
            </div>

            <h2 style={{ marginTop: 0 }}>{t('product.title')}</h2>

            {isLoading ? (
                <div className="small">{t('product.loading')}</div>
            ) : error ? (
                <Alert>
                    {t('product.error')}: {getApiErrorMessage(error).message}
                </Alert>
            ) : !data ? null : (
                <Card>
                    <div style={{ display: 'flex', gap: 14, alignItems: 'flex-start', flexWrap: 'wrap' }}>
                        <img
                            src={data.thumbnail}
                            alt={data.title}
                            style={{ width: 180, height: 180, objectFit: 'cover', borderRadius: 14, border: '1px solid var(--border)' }}
                        />

                        <div style={{ flex: 1, minWidth: 260 }}>
                            <div style={{ fontSize: 20, fontWeight: 900 }}>{data.title}</div>
                            <div className="small" style={{ marginTop: 6 }}>
                                {data.category} • rating: {data.rating}
                            </div>
                            <div style={{ marginTop: 10, fontWeight: 900 }}>${data.price}</div>
                            <p className="small" style={{ marginTop: 10 }}>
                                {data.description}
                            </p>
                        </div>
                    </div>

                    {data.images?.length ? (
                        <div style={{ marginTop: 14 }}>
                            <div className="small" style={{ marginBottom: 8 }}>Images</div>
                            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                                {data.images.slice(0, 6).map((src) => (
                                    <img
                                        key={src}
                                        src={src}
                                        alt=""
                                        style={{ width: 110, height: 110, objectFit: 'cover', borderRadius: 12, border: '1px solid var(--border)' }}
                                    />
                                ))}
                            </div>
                        </div>
                    ) : null}
                </Card>
            )}
        </div>
    );
}