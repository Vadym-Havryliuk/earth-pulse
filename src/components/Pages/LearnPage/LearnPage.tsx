import type { LearnPageProps } from '../../App/App';
import './LearnPage.css';

const LearnPage = ({dark}: LearnPageProps) => {
    const cardStyles = dark ? {backgroundColor: '#12171f', border: '1px solid #2c3646'} : {};
    const headingColor = dark ? {color: '#f1f5f9'} : {};
    const textColor = dark ? {color: '#8b97aa'} : {};

    return (
        <div className="learn-page page">
            <h1 className="learn-page__heading heading" style={headingColor}>
                Що означає магнітуда
            </h1>
            <p className="learn-page__description description" style={textColor}>
                Шкала логарифмічна: кожна ціла одиниця означає приблизно в 32 рази більше енергії.
            </p>
            <div className="learn-page__magnitude-cards">
                <div className="learn-page__magnitude-card" style={cardStyles}>
                    <div className="learn-page__marnitude-color"></div>
                    <h2 className="learn-page__magnitude-value" style={headingColor}>M 2–3.9</h2>
                    <p className="learn-page__magnitude-description" style={textColor}>
                        Зазвичай не відчувається
                    </p>
                </div>
                <div className="learn-page__magnitude-card" style={cardStyles}>
                    <div className="learn-page__marnitude-color"></div>
                    <h2 className="learn-page__magnitude-value" style={headingColor}>M 4–4.9</h2>
                    <p className="learn-page__magnitude-description" style={textColor}>
                        Помітний струс, дрібні пошкодження рідкі
                    </p>
                </div>
                <div className="learn-page__magnitude-card" style={cardStyles}>
                    <div className="learn-page__marnitude-color"></div>
                    <h2 className="learn-page__magnitude-value" style={headingColor}>M 5–5.9</h2>
                    <p className="learn-page__magnitude-description" style={textColor}>
                        Слабкі споруди можуть постраждати
                    </p>
                </div>
                <div className="learn-page__magnitude-card" style={cardStyles}>
                    <div className="learn-page__marnitude-color"></div>
                    <h2 className="learn-page__magnitude-value" style={headingColor}>M 6+</h2>
                    <p className="learn-page__magnitude-description" style={textColor}>
                        Руйнівні землетруси на великих площах
                    </p>
                </div>
            </div>
        </div>
    )
}

export default LearnPage;