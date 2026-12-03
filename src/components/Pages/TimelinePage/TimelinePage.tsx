import { useState, useEffect } from 'react';
 
import Events from '../../../Servers/Server';
import type { QuakeEvent } from '../../../Servers/Server';
import type { TimelinePageProps } from '../../App/App';

import './TimelinePage.css';

const TimelinePage = ({quake}: TimelinePageProps) => {
    const [filter, setFilter] = useState<string>('7 days');

    let countOfElements: number = 7;
    
    switch(filter) {
        case '24 hours':
            countOfElements = 7;
        break;
        case '7 days':
            countOfElements = 7;
        break;
        case '30 days':
            countOfElements = 30;
        break;
    }

    const getActivities = () => {
        const activities = [];

        for (let i = 0; i < 30; i++) {
            const count: number = quake.filter(item => {
                const days: number = Math.floor((Date.now() - item.time.getTime()) / 1000 / 60 / 60 / 24);

                return days === i;
            }).length;

            activities.push(count);
        }

        return activities;
    }

    const max: number = getActivities().reduce((biggest, current) => {
        return current > biggest ? current : biggest;
    }, 0);
    
    const chooseFilter = (e: React.MouseEvent<HTMLButtonElement>): void => {
        const time: string | undefined = e.currentTarget.dataset.time;

        if (time) setFilter(time);
    }

    const active24: string | null = filter === '24 hours' ? 'active' : null;
    const active7: string | null = filter === '7 days' ? 'active' : null;
    const active30: string | null = filter === '30 days' ? 'active' : null;

    return (
        <div className="timeline-page page">
            <h1 className="timeline-page__heading heading">Таймлайн подій</h1>
            <p className="timeline-page__description description">Кількість подій за день.</p>
            <div className="timeline-page__buttons">
                <button 
                    className={`timeline-page__button ${active24}`} 
                    data-time="24 hours"
                    onClick={e => chooseFilter(e)}>
                    24 години</button>
                <button 
                    className={`timeline-page__button ${active7}`}
                    data-time="7 days"
                    onClick={e => chooseFilter(e)}>
                    7 днів</button>
                <button 
                    className={`timeline-page__button ${active30}`}
                    data-time="30 days"
                    onClick={e => chooseFilter(e)}>
                    30 днів</button>
            </div>
            <div className="timeline-page__card">
                <div className="timeline-page__graph">
                    {
                        Array.from({length: countOfElements}, (item, i) => {
                            const height: string = `${(getActivities()[i] / max) * 100}%`;
                            let classes: string = 'timeline-page__activity';

                            if (getActivities()[i] === max) classes += ' max';

                            return (
                                <div className={classes} style={{height: height}}></div>
                            )
                        })
                    }
                </div>
                <span className="timeline-page__text">Пік активності позначено акцентним кольором.</span>
            </div>
        </div>
    )
}

export default TimelinePage;