import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';

import type { MapePageProps } from '../../App/App';
import type { QuakeEvents } from '../../../Servers/ExtraServer';

import './MapPage.css';

const MapPage = ({
    quake, 
    timeAgo, 
    getDepth, 
    getMagnitude, 
    getColorBadge,
    dark,
    lastEvent}: MapePageProps) => {

    const [filter, setFilter] = useState<string>('7 days');
    const [minMagnitude, setMinMagnitude] = useState<number>(4);

    const headingColor = dark ? {color: '#f1f5f9'} : {};
    const textColor = dark ? {color: '#8b97aa'} : {};
    const cardStyles = dark ? {backgroundColor: '#12171f', border: '1px solid #2c3646'} : {};
    const buttonStyles = {...headingColor, ...cardStyles};
    const activeButtonStyles = dark ? {...buttonStyles, backgroundColor: '#f97316', color: '#1a0e05'} : {};
    const rangeStyles = dark ? {
        accentColor: '#f97316', 
        backgroundColor: 'rgb(52, 52, 52)', 
        border: '1px solid #5f5f5f'
    } : {};

    const chooseFilter = (e: React.MouseEvent<HTMLButtonElement>): void => {
        const time: string | undefined = e.currentTarget.dataset.time;

        if (time) setFilter(time);
    }

    const changeRange = (e: React.ChangeEvent<HTMLInputElement>): void => {
        setMinMagnitude(Number(e.currentTarget.value));
    }

    const active24: string | null = filter === '24 hours' ? 'active' : null;
    const active7: string | null = filter === '7 days' ? 'active' : null;
    const active30: string | null = filter === '30 days' ? 'active' : null;

    const quakeEvents: QuakeEvents[] = quake.filter(item => {
        const hours: number = Math.floor((lastEvent.getTime() - item.time.getTime()) / 1000 / 60 / 60);
        const days: number = Math.floor(hours / 24);

        if (filter === '24 hours') return hours <= 24;
        if (filter === '7 days') return days <= 7;
        if (filter === '30 days') return days <= 30;
    });

    const rangeEvents: QuakeEvents[] = quakeEvents.filter(item => {
        const value: number = Number(item.magnitude.toFixed(1));

        return value >= minMagnitude;
    })

    const visibleEvents: QuakeEvents [] = rangeEvents.filter((item, i) => i < 7);

    const eventElements: React.JSX.Element[] = visibleEvents.map(item => {
        return (
            <Link className="main-page__item" to={`/events/${item.id}`} style={cardStyles}>
                <span className={`main-page__badge ${getColorBadge(Number(item.magnitude))}`}>
                    {getMagnitude(item)}
                </span>
                <span className="main-page__sp">
                    <b style={headingColor}>{item.place}</b><br/>
                    <span className="main-page__mute" style={textColor}>{getDepth(item)} · {timeAgo(item.time)}</span>
                </span>
            </Link>
        )
    });

    return (
        <div className="map-page page">
            <h1 className="map-page__heading heading" style={headingColor}>Live-карта подій</h1>
            <p className="map-page__description description" style={textColor}>
                Землетруси за обраний період. Натисніть подію, щоб відкрити деталі. Дані умовні.
            </p>
            <div className="map-page__buttons">
                <button 
                    onClick={e => chooseFilter(e)} 
                    className={`map-page__button ${active24}`} 
                    data-time="24 hours"
                    style={active24 ? activeButtonStyles : buttonStyles}>24 години</button>
                <button 
                    onClick={e => chooseFilter(e)} 
                    className={`map-page__button ${active7}`} 
                    data-time="7 days"
                    style={active7 ? activeButtonStyles : buttonStyles}>7 днів</button>
                <button 
                    onClick={e => chooseFilter(e)} 
                    className={`map-page__button ${active30}`} 
                    data-time="30 days"
                    style={active30 ? activeButtonStyles : buttonStyles}>30 днів</button>
            </div>
            <label htmlFor="magnitude" className="map-page__label"  style={headingColor}>
                Мінімальна магнітуда: <b id="mv">
                    M {minMagnitude % 1 === 0 ? `${minMagnitude}.0` : minMagnitude}
                </b>
            </label>
            <input
                className="map-page__range"
                type="range"
                id="magnitude"
                min="0"
                max="7"
                step="0.5"
                value={minMagnitude}
                style={rangeStyles}
                onChange={e => changeRange(e)}
            />
            <div className="map-page__main-content">
                <div className="map-page__map" style={cardStyles}>
                    <div className="map-page__map-image">
                        <div className="map-page__land land-na1"></div>
                        <div className="map-page__land land-na2"></div>
                        <div className="map-page__land land-na3"></div>
                        <div className="map-page__land land-na4"></div>
                        <div className="map-page__land land-sa1"></div>
                        <div className="map-page__land land-sa2"></div>
                        <div className="map-page__land land-sa3"></div>
                        <div className="map-page__land land-ea1"></div>
                        <div className="map-page__land land-ea2"></div>
                        <div className="map-page__land land-ea3"></div>
                        <div className="map-page__land land-ea4"></div>
                        <div className="map-page__land land-ea5"></div>
                        <div className="map-page__land land-ea6"></div>
                        <div className="map-page__land land-asia1"></div>
                        <div className="map-page__land land-asia2"></div>
                        <div className="map-page__land land-asia3"></div>
                        <div className="map-page__land land-asia4"></div>
                        <div className="map-page__land land-au1"></div>
                        <div className="map-page__land land-au2"></div>
                    </div>
                </div>
                <div className="map-page__events" style={cardStyles}>
                    <h2 className="map-page__events-heading" style={headingColor}>Події ({rangeEvents.length})</h2>
                    <div className="main-page__events-wrapper">
                        {eventElements}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default MapPage;