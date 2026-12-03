import { useState } from 'react';

import type { ComparePageProps } from '../../App/App';
import type { QuakeEvent } from '../../../Servers/Server';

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

    const biggestEventA: number = +regionQuakeA.map(item => item.magnitude).reduce((biggest, current) => {
        return current > biggest ? current: biggest;
    }, 0).toFixed(1);

    const biggestEventB: number = +regionQuakeB.map(item => item.magnitude).reduce((biggest, current) => {
        return current > biggest ? current: biggest;
    }, 0).toFixed(1);

    const averageDepthA: number = Math.round(regionQuakeA.map(item => item.depth).reduce((previous, current) => {
        return previous + current;
    }, 0) / regionQuakeA.length);

    const averageDepthB: number = Math.round(regionQuakeB.map(item => item.depth).reduce((previous, current) => {
        return previous + current;
    }, 0) / regionQuakeB.length);

    const countA: number = regionQuakeA.length;
    const countB: number = regionQuakeB.length;

    const maxCount: number = countA > countB ? countA : countB;
    const maxMagnitude: number = biggestEventA > biggestEventB ? biggestEventA : biggestEventB;
    const maxDepth: number = averageDepthA > averageDepthB ? averageDepthA : averageDepthB;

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
                        <b className="compare-page__value">{countA}</b>
                        <div className="bar">
                            <div 
                                className="bar__fill" 
                                style={{width: `${(countA / maxCount) * 100}%`}}></div>
                        </div>
                        <div className="bar">
                            <div 
                                className="bar__fill bar__fill_blue" 
                                style={{width: `${(countB / maxCount) * 100}%`}}></div>
                        </div>
                        <b className="compare-page__value">{countB}</b>
                    </div>
                </div>
                <div className="compare-page__row">
                    <p className="compare-page__label">Найсильніша подія</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value">{biggestEventA}</b>
                        <div className="bar">
                            <div 
                                className="bar__fill" 
                                style={{width: `${(biggestEventA / maxMagnitude) * 100}%`}}></div>
                        </div>
                        <div className="bar">
                            <div 
                                className="bar__fill bar__fill_blue" 
                                style={{width: `${(biggestEventB / maxMagnitude) * 100}%`}}></div>
                        </div>
                        <b className="compare-page__value">{biggestEventB}</b>
                    </div>
                </div>
                <div className="compare-page__row">
                    <p className="compare-page__label">Середня глибина, км</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value">{averageDepthA}</b>
                        <div className="bar">
                            <div 
                                className="bar__fill" 
                                style={{width: `${(averageDepthA / maxDepth) * 100}%`}}></div>
                        </div>
                        <div className="bar">
                            <div 
                                className="bar__fill bar__fill_blue"
                                style={{width: `${(averageDepthB / maxDepth) * 100}%`}}></div>
                        </div>
                        <b className="compare-page__value">{averageDepthB}</b>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ComparePage;