import { Link } from 'react-router-dom';

import './RegionPage.css';

const RegionPage = () => {
    return (
        <div className="region-page page">
            <h1 className="region-page__heading heading">Регіон: Японія</h1>
            <div className="region-page__region-group">
                <button className="region-page__region-button active">Японія</button>
                <button className="region-page__region-button">Індонезія</button>
                <button className="region-page__region-button">Чилі</button>
                <button className="region-page__region-button">Туреччина</button>
                <button className="region-page__region-button">Нова Зеландія</button>
                <button className="region-page__region-button">Аляска</button>
            </div>
            <div className="region-page__parameters">
                <div className="region-page__card">
                    <span>Подій</span>
                    <b>3</b>
                </div>
                <div className="region-page__card">
                    <span>Максимум</span>
                    <b>M 5.8</b>
                </div>
                <div className="region-page__card">
                    <span>Середня глибина</span>
                    <b>40 км</b>
                </div>
            </div>
            <div className="region-page__events">
                <h2 className="region-page__events-heading">Останні події</h2>
                <div className="region-page__events-list">
                    <Link to="/events/1" className="region-page__event">
                        <span className="badge">M 5.8</span>
                        <span>глибина 35 км</span>
                        <span>12 хв тому</span>
                    </Link>
                    <Link to="/events/1" className="region-page__event">
                        <span className="badge">M 5.5</span>
                        <span>глибина 70 км</span>
                        <span>9 год тому</span>
                    </Link>
                    <Link to="/events/1" className="region-page__event">
                        <span className="badge">M 4.6</span>
                        <span>глибина 15 км</span>
                        <span>4 дн. тому</span>
                    </Link>
                </div>
            </div>
        </div>
    )
};

export default RegionPage;