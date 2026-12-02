import { useState } from 'react';

import type { ComparePageProps } from '../../App/App';
import type { QuakeEvent } from '../../Servers/Server';

import './ComparePage.css';

const ComparePage = ({quake}: ComparePageProps) => {
    const [regionA, setRegionA] = useState<string>("Японія");
    const [regionB, setRegionB] = useState<string>("Чилі");

    const regionKeywords: Record<string, string[]> = {
        "Японія": ["japan"], 
        "Індонезія": ["indonesia"], 
        "Чилі": ["chile"], 
        "Туреччина": ["turkey", "türkiye"], 
        "Нова Зеландія": ["new zealand"], 
        "Аляска": ["alaska", ", ak"]
    };

    const regions = ["Японія", "Індонезія", "Чилі", "Туреччина", "Нова Зеландія", "Аляска"];

    const changeRegionA = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setRegionA(e.currentTarget.value);
    }

    const changeRegionB = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setRegionB(e.currentTarget.value);
    }

    const regionQuakeA: QuakeEvent[] = quake.filter(item => {
        return regionKeywords[regionA].some(word => item.place.toLowerCase().includes(word));
    });

    const regionQuakeB: QuakeEvent[] = quake.filter(item => {
        return regionKeywords[regionB].some(word => item.place.toLowerCase().includes(word));
    });

    return (
        <div className="compare-page page">
            <h1 className="compare-page__heading heading">Порівняння регіонів</h1>
            <div className="compare-page__compare-controls">
                <select 
                    className="compare-page__region select" 
                    value={regionA} 
                    onChange={e => changeRegionA(e)}>
                    {regions.map((r) => (
                        <option key={r} value={r}>{r}</option>
                    ))}
                </select>
                <span className="compare-page__vs">vs</span>
                <select className="compare-page__region select" 
                    value={regionB} 
                    onChange={e => changeRegionB(e)}>
                    {regions.map((r) => (
                        <option key={r} value={r}>{r}</option>
                    ))}
                </select>
            </div>
            <section className="compare-page__compare-card">
                <div className="compare-page__row">
                    <p className="compare-page__label">Подій (у вибірці)</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value">3</b>
                        <div className="bar">
                            <div className="bar__fill"></div>
                        </div>
                        <div className="bar">
                            <div className="bar__fill bar__fill_blue"></div>
                        </div>
                        <b className="compare-page__value">3</b>
                    </div>
                </div>
                <div className="compare-page__row">
                    <p className="compare-page__label">Найсильніша подія</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value">5.8</b>
                        <div className="bar">
                            <div className="bar__fill"></div>
                        </div>
                        <div className="bar">
                            <div className="bar__fill bar__fill_blue"></div>
                        </div>
                        <b className="compare-page__value">5</b>
                    </div>
                </div>
                <div className="compare-page__row">
                    <p className="compare-page__label">Середня глибина, км</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value">40</b>
                        <div className="bar">
                            <div className="bar__fill"></div>
                        </div>
                        <div className="bar">
                            <div className="bar__fill bar__fill_blue"></div>
                        </div>
                        <b className="compare-page__value">45</b>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ComparePage;