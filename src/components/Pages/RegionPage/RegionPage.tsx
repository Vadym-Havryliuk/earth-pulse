import { Link, useParams } from 'react-router-dom';
import { useState } from 'react';

import type { RegionPageProps } from '../../App/App';

import './RegionPage.css';

const RegionPage = ({
    quake, 
    regions, 
    timeAgo, 
    getDepth, 
    getMagnitude, 
    getColorBadge,
    grey, 
    white,
    black1,
    black2,
    black3,
    black4,
    black5}: RegionPageProps) => {
    const { name } = useParams();

    const [place, setPlace] = useState<string>(() => name ? name : 'Японія');

    const onChangePlace = (e: React.MouseEvent<HTMLButtonElement>) => {
        setPlace(e.currentTarget.textContent);
    };

    const visibleEvents = quake.filter(item => item.place === place)
        .filter((item, i) => i < 3);

    const maxMagnitude = Number(visibleEvents.map(item => item.magnitude).reduce((biggest, current) => {
        return current > biggest ? current : biggest;
    }, 0).toFixed(1));

    const averageDepth = Math.round(visibleEvents.map(item => item.depth).reduce((prev, current) => {
       return prev + current;
    }, 0) / visibleEvents.length);

    return (
        <div className="region-page page">
            <h1 className="region-page__heading heading">Регіон: {place}</h1>
            <div className="region-page__region-group">
                {
                    regions.map(region => {
                        let classes: string ='region-page__region-button';
                        if (region === place) classes += ' active';

                        return <button className={classes} onClick={onChangePlace}>{region}</button>
                    })
                }
            </div>
            <div className="region-page__parameters">
                <div className="region-page__card">
                    <span>Подій</span>
                    <b>{visibleEvents.length}</b>
                </div>
                <div className="region-page__card">
                    <span>Максимум</span>
                    <b>M {maxMagnitude}</b>
                </div>
                <div className="region-page__card">
                    <span>Середня глибина</span>
                    <b>{averageDepth} км</b>
                </div>
            </div>
            <div className="region-page__events">
                <h2 className="region-page__events-heading">Останні події</h2>
                <div className="region-page__events-list">
                    {
                        visibleEvents.map(item => (
                            <Link to={`/events/${item.id}`} className="region-page__event">
                                <span className={`${getColorBadge(item.magnitude)}`}>{getMagnitude(item)}</span>
                                <span>{getDepth(item)}</span>
                                <span>{timeAgo(item.time)}</span>
                            </Link>
                        ))
                    }
                </div>
            </div>
        </div>
    )
};

export default RegionPage;