import type { DataPageProps } from '../../App/App';
import './DataPage.css';

const DataPage = ({dark}: DataPageProps) => {
    const cardStyles = dark ? {backgroundColor: '#12171f', border: '1px solid #2c3646'} : {};
    const headingColor = dark ? {color: '#f1f5f9'} : {};
    const textColor = dark ? {color: '#8b97aa'} : {};

    return (
        <div className="data-page page">
            <h1 className="data-page__heading heading" style={headingColor}>Про дані</h1>
            <p className="data-page__description description" style={textColor}>
                Звідки беруться події та які в них обмеження.
            </p>
            <div className="data-page__grid">
                <div className="data-page__card" style={cardStyles}>
                    <span className="data-page__card-span" style={textColor}>ДЖЕРЕЛО</span>
                    <h2 className="data-page__card-heading" style={headingColor}>USGS Earthquake Catalog</h2>
                    <p className="data-page__card-text" style={textColor}>
                        Відкритий каталог землетрусів у форматі GeoJSON з фільтрами за часом, місцем і силою.
                    </p>
                </div>
                <div className="data-page__card" style={cardStyles}>
                    <span className="data-page__card-span" style={textColor}>ОНОВЛЕННЯ</span>
                    <h2 className="data-page__card-heading" style={headingColor}>Майже в реальному часі</h2>
                    <p className="data-page__card-text" style={textColor}>
                        Нові події з’являються протягом кількох хвилин, а параметри можуть уточнюватися.
                    </p>
                </div>
            </div>
            <div className="data-page__details">
                <details style={cardStyles}>
                    <summary style={headingColor}>
                        Чим магнітуда відрізняється віwд інтенсивності?
                    </summary>
                    <p style={textColor}>
                        Магнітуда вимірює енергію події, а інтенсивність те, як її відчули в конкретному місці.
                    </p>
                </details>
                <details style={cardStyles}>
                    <summary style={headingColor}>
                        Чому параметри події змінюються?
                    </summary>
                    <p style={textColor}>
                        Спершу оцінка швидка, а згодом уточнюється після обробки даних станцій.
                    </p>
                </details>
                <details style={cardStyles}>
                    <summary style={headingColor}>
                        Чи можна покладатися на сайт для безпеки?
                    </summary>
                    <p style={textColor}>
                        Ні, це освітній проєкт. У разі небезпеки дивіться офіційні повідомлення служб.
                    </p>
                </details>
            </div>
        </div>
    )
}

export default DataPage;