import { useState, useEffect } from 'react';

import AlertRule from '../../Elements/AlertRule/AlertRule';

import './AlertsPage.css';
import type { AlertsPageProps } from '../../App/App';

export type AlertRuleProps = {
    region: string,
    minMagnitude: number,
    alertType: string,
    isActive: boolean,
    toggleRule: () => void,
    deleteRule: (id: number) => void
}

const AlertsPage = ({
    grey, 
    white,
    black1,
    black2,
    black3,
    black4,
    black5}: AlertsPageProps) => {
    const [rules, setRules] = useState<{
        region: string;
        minMagnitude: number;
        alertType: string;
        isActive: boolean;
    }[]>(() => {
        const saved = localStorage.getItem('rules');

        if (saved) return JSON.parse(saved);
        return [
            {region: 'Японія', minMagnitude: 5, alertType: 'Email', isActive: true},
            {region: 'Чилі', minMagnitude: 6, alertType: 'Push', isActive: true}
        ]
    });

    const [region, setRegion] = useState<string>('Японія');
    const [minValue, setMinValue] = useState<number>(5);
    const [alertType, setAlertType] = useState<string>('Email');

    useEffect(() => {
        localStorage.setItem('rules', JSON.stringify(rules));
    }, [rules])

    const onChangeRegion = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        setRegion(e.currentTarget.value);
    };

    const onChangeMinValue = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        setMinValue(Number(e.currentTarget.value));
    };

    const onChangeAlertType = (e: React.ChangeEvent<HTMLSelectElement>): void => {
        setAlertType(e.currentTarget.value);
    };

    function toggleRule(id: number): void {
        setRules(prev => {
            return prev.map((item, i) => (
                i === id ? {...item, isActive: !item.isActive} : item
            ))
        });
    };

    const addNewRule = (region: string, minMagnitude: number, alertType: string): void => {
        setRules(prev => [...prev, {region, minMagnitude, alertType, isActive: true}]);
    };

    function deleteRule(id: number): void {
        setRules(prev => prev.filter((rule, i) => i !== id));
    };

    return (
        <div className="alerts-page page">
            <h1 className="alerts-page__heading heading">Сповіщення</h1>
            <p className="alerts-page__description description">Правила підписок: регіон, поріг магнітуди й канал.</p>
            <div className="alerts-page__parameters">
                <select 
                    className="alerts-page__region select" 
                    value={region}
                    onChange={e => onChangeRegion(e)}>
                    <option value="Японія">Японія</option>
                    <option value="Індонезія">Індонезія</option>
                    <option value="Чилі">Чилі</option>
                    <option value="Туреччина">Туреччина</option>
                    <option value="Нова Зеландія">Нова Зеландія</option>
                    <option value="Аляска">Аляска</option>
                </select>
                <select 
                    className="alerts-page__number select" 
                    value={minValue}
                    onChange={e => onChangeMinValue(e)}>
                    <option value="4">4</option>
                    <option value="5">5</option>
                    <option value="6">6</option>
                    <option value="7">7</option>
                </select>
                <select 
                    className="alerts-page__email-push select" 
                    value={alertType}
                    onChange={e => onChangeAlertType(e)}>
                    <option value="Email">Email</option>
                    <option value="Push">Push</option>
                </select>
                <button 
                    className="alerts-page__rule-button" 
                    onClick={() => addNewRule(region, minValue, alertType)}>
                        + Додати правило
                    </button>
            </div>
            <ul className="alerts-page__rules">
                {
                    rules.map((item, index) => (
                        <AlertRule {...item} 
                            toggleRule={() => toggleRule(index)}
                            deleteRule={() => deleteRule(index)}/>
                    ))
                }
            </ul>
        </div>
    )
}

export default AlertsPage;