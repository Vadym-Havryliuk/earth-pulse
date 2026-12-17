import { useState } from 'react';

import type { ComparePageProps } from '../../App/App';
import type { QuakeEvent } from '../../../Servers/Server';

import './ComparePage.css';

const ComparePage = ({quake, dark}: ComparePageProps) => {
    const [regionA, setRegionA] = useState<string>("Японія");
    const [regionB, setRegionB] = useState<string>("Чилі");

    const headingColor = dark ? {color: '#f1f5f9'} : {};
    const selectStyles = dark ? {
        color: '#f1f5f9', 
        backgroundColor: '#1b222d',
        border: '1px solid #2c3646'
    } : {};
    const cardStyles = dark ? {backgroundColor: '#12171f', border: '1px solid #2c3646'} : {};
    const textColor = dark ? {color: '#8b97aa'} : {};
    const fillColor = dark ? {backgroundColor: '#f97316'} : {};
    const barColor = dark ? {backgroundColor: '#2c3646'} : {};

    const selectTheme = dark ? 'dark' : 'light';

    const regions: string[] = ['Японія', 'Індонезія', 'Чилі', 'Туреччина', 'Нова Зеландія', 'Аляска'];

    const changeRegionA = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setRegionA(e.currentTarget.value);
    }

    const changeRegionB = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setRegionB(e.currentTarget.value);
    }

    const regionQuakeA: QuakeEvent[] = quake.filter(item => {
        return item.place === regionA;
    });

    const regionQuakeB: QuakeEvent[] = quake.filter(item => {
        return item.place === regionB;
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
            <h1 className="compare-page__heading heading" style={headingColor}>Порівняння регіонів</h1>
            <div className="compare-page__compare-controls">
                <select
                    style={selectStyles} 
                    className={`compare-page__region select ${selectTheme}`}
                    value={regionA} 
                    onChange={e => changeRegionA(e)}>
                    {regions.map((r) => {
                        const selectedStyle = r === regionA ? 
                        {
                            backgroundColor: '#8ad8fa',
                            color: '#8b97aa'
                        } : {};

                        return <option key={r} value={r} style={selectedStyle}>{r}</option>;
                    })}
                </select>
                <span className="compare-page__vs" style={headingColor}>vs</span>
                <select 
                    style={selectStyles}
                    className={`compare-page__region select ${selectTheme}`} 
                    value={regionB} 
                    onChange={e => changeRegionB(e)}>
                    {regions.map((r) => {
                        const selectedStyle = r === regionB && dark ? 
                        {
                            backgroundColor: '#8ad8fa',
                            color: '#8b97aa'
                        } : {};

                        return <option key={r} value={r} style={selectedStyle}>{r}</option>;
                    })}
                </select>
            </div>
            <section className="compare-page__compare-card" style={cardStyles}>
                <div className="compare-page__row">
                    <p className="compare-page__label" style={textColor}>Подій (у вибірці)</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value" style={headingColor}>{countA}</b>
                        <div className="bar" style={barColor}>
                            <div
                                className="bar__fill" 
                                style={{width: `${(countA / maxCount) * 100}%`, ...fillColor}}></div>
                        </div>
                        <div className="bar" style={barColor}>
                            <div 
                                className="bar__fill bar__fill_blue" 
                                style={{width: `${(countB / maxCount) * 100}%`}}></div>
                        </div>
                        <b className="compare-page__value" style={headingColor}>{countB}</b>
                    </div>
                </div>
                <div className="compare-page__row">
                    <p className="compare-page__label" style={textColor}>Найсильніша подія</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value" style={headingColor}>{biggestEventA}</b>
                        <div className="bar" style={barColor}>
                            <div 
                                className="bar__fill" 
                                style={{width: `${(biggestEventA / maxMagnitude) * 100}%`, ...fillColor}}></div>
                        </div>
                        <div className="bar" style={barColor}>
                            <div 
                                className="bar__fill bar__fill_blue" 
                                style={{width: `${(biggestEventB / maxMagnitude) * 100}%`}}></div>
                        </div>
                        <b className="compare-page__value" style={headingColor}>{biggestEventB}</b>
                    </div>
                </div>
                <div className="compare-page__row">
                    <p className="compare-page__label" style={textColor}>Середня глибина, км</p>
                    <div className="compare-page__line">
                        <b className="compare-page__value" style={headingColor}>{averageDepthA}</b>
                        <div className="bar" style={barColor}>
                            <div 
                                className="bar__fill" 
                                style={{width: `${(averageDepthA / maxDepth) * 100}%`, ...fillColor}}></div>
                        </div>
                        <div className="bar" style={barColor}>
                            <div 
                                className="bar__fill bar__fill_blue"
                                style={{width: `${(averageDepthB / maxDepth) * 100}%`}}></div>
                        </div>
                        <b className="compare-page__value" style={headingColor}>{averageDepthB}</b>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default ComparePage;