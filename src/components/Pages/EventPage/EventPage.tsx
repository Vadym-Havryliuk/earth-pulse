import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

import type { EventPageProps } from '../../App/App';

import './EventPage.css';

const EventPage = ({
    quake, 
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
    black5}: EventPageProps) => {
    const { event } = useParams();

    const quakeData = quake.filter((item) => {
        return item.id === event;
    })[0];

    const { magnitude, time, place } = quakeData;

    const powerfulQuake = magnitude >= 6 ? <div className="warning-card">
        <b>Сильний землетрус {getMagnitude(quakeData)}</b>
        <span>Можливі руйнування й афтершоки. Слідкуйте за офіційними повідомленнями.</span>
    </div> : null;

    return (
        <div className="event-page page">
            <Link to="/" className="event-page__link">&larr; До карти</Link>
            {powerfulQuake}
            <div className="event-page__heading">
                <span className={`badge ${getColorBadge(magnitude)}`}>{getMagnitude(quakeData)}</span>
                <h1 className="heading">{place}</h1>
            </div>
            <div className="event-page__parameters">
                <div className="event-page__parameter">
                    <span className="event-page__property">Глибина</span>
                    <b className="event-page__value">{getDepth(quakeData).replace('глибина ', '')}</b>
                </div>
                <div className="event-page__parameter">
                    <span className="event-page__property">Давність</span>
                    <b className="event-page__value">{timeAgo(time).replace(' тому', '')}</b>
                </div>
                <div className="event-page__parameter">
                    <span className="event-page__property">Регіон</span>
                    <Link to={`/region/${place}`} className="event-page__value">{place}</Link>
                </div>
            </div>
            <button className="event-page__button">Сповіщати про афтершоки</button>
        </div>
    )
}

export default EventPage;