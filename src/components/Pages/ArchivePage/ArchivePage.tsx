import { useState } from 'react';

import type { ArchivePageProps } from '../../App/App';

import './ArchivePage.css';

const ArchivePage = ({
    quake, 
    timeAgo, 
    getMagnitude, 
    getColorBadge,
    grey, 
    white,
    black1,
    black2,
    black3,
    black4,
    black5}: ArchivePageProps) => {
    const [page, setPage] = useState<number>(1);
    const [region, setRegion] = useState<string>('Усі');
    const [minMagnitude, setMinMagnitude] = useState<number>(0);

    const regionEvents = region === 'Усі' ? quake : 
        quake.filter(item => {
            return item.place === region;
        });

    const magnitudeRegionEvents = regionEvents.filter(item => {
        return item.magnitude >= minMagnitude;
    });

    const onChangePage = (i: number): void => {
        if (i === -1 && page > 1 || i === 1 && page * 5 <= magnitudeRegionEvents.length) {
            setPage(page => page + i);
        }
    };

    const num: number = magnitudeRegionEvents.length % 5 ? 
        Math.ceil(magnitudeRegionEvents.length / 5) : 
        magnitudeRegionEvents.length / 5;

    const onChangeRegion = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setRegion(e.currentTarget.value);
        setPage(1);
    }

    const onChangeMagnitude = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setMinMagnitude(Number(e.currentTarget.value));
        setPage(1);
    }

    const regions = ['Усі', 'Японія', 'Індонезія', 'Чилі', 'Туреччина', 'Нова Зеландія', 'Аляска'];

    return (
        <div className="archive-page page">
            <h1 className="archive-page__heading heading">Архів подій</h1>
            <div className="archive-page__filter">
                <select className="archive-page__region select"
                    value={region} 
                    onChange={onChangeRegion}>
                    {
                        regions.map(item => (
                            <option value={item}>{item}</option>
                        ))
                    }
                </select>
                <select className="archive-page__magnitude select" 
                    value={minMagnitude} 
                    onChange={onChangeMagnitude}>
                    <option value="0">M 0</option>
                    <option value="4">M 4</option>
                    <option value="5">M 5</option>
                    <option value="6">M 6</option>
                </select>
            </div>
            <section className="archive-page__card">
                <table className="archive-page__table">
                    <thead>
                        <tr>
                            <th scope="col">Регіон</th>
                            <th scope="col">Магнітуда</th>
                            <th scope="col">Глибина</th>
                            <th scope="col">Давність</th>
                        </tr>
                    </thead>
                    <tbody>
                        {
                            magnitudeRegionEvents.filter((item, i) => i >= (page - 1) * 5 && i < page * 5).map(item => (
                                <tr>
                                    <td>{item.place}</td>
                                    <td>
                                        <span className={`badge ${getColorBadge(item.magnitude)}`}>
                                            {getMagnitude(item)}
                                        </span>
                                    </td>
                                    <td>{Math.round(item.depth)} км</td>
                                    <td>{timeAgo(item.time)}</td>
                                </tr>
                            ))
                        }
                    </tbody>
                </table>
            </section>
            <div className="archive-page__list-switcher">
                <button onClick={() => onChangePage(-1)}>&larr; Назад</button>
                <span>Сторінка {page} з {num}</span>
                <button onClick={() => onChangePage(1)}>Далі &rarr;</button>
            </div>
        </div>
    )
}

export default ArchivePage;