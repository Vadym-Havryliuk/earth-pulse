import { useParams } from 'react-router-dom';
import { Link } from 'react-router-dom';

import type { EventPageProps } from '../../App/App';
import type { QuakeData } from '../../App/App';

import './EventPage.css';

const EventPage = ({quake}: EventPageProps) => {
    const { event } = useParams();

    const quakeData: QuakeData = quake.filter((item) => {
        return item.id === Number(event);
    })[0];

    const { magnitude, deep, time, region } = quakeData;

    return (
        <div className="event-page page">
            <Link to="/" className="event-page__link">&larr; До карти</Link>
            <div className="event-page__heading">
                <span className="badge">M {magnitude}</span>
                <h1 className="heading">{region}</h1>
            </div>
            <div className="event-page__parameters">
                <div className="event-page__parameter">
                    <span className="event-page__property">Глибина</span>
                    <b className="event-page__value">{deep} км</b>
                </div>
                <div className="event-page__parameter">
                    <span className="event-page__property">Давність</span>
                    <b className="event-page__value">{time}</b>
                </div>
                <div className="event-page__parameter">
                    <span className="event-page__property">Регіон</span>
                    <Link to={`/region/${region}`} className="event-page__value">{region}</Link>
                </div>
            </div>
            <button className="event-page__button">Сповіщати про афтершоки</button>
        </div>
    )
}

export default EventPage;