import type { AlertRuleProps } from '../../Pages/AlertsPage/AlertsPage';

import './AlertRule.css';

const AlertRule = ({
        region, 
        minMagnitude, 
        alertType, 
        isActive, 
        toggleRule, 
        deleteRule, 
        style,
        headingColor,
        dark
    }: AlertRuleProps) => {

    const inputStyles = dark ? {accentColor: '#f97316', color: '#12171f'} : {};
    const buttonColor = dark ? {backgroundColor: '#fb7185'} : {};    
    
    return (
        <li className="alerts-rule__rule" style={style}>
            <b className="alerts-rule__region" style={headingColor}>{region}</b>
            <span className="alerts-rule__condition" style={headingColor}>
                M {minMagnitude}+ · {alertType}
            </span>
            <label className="alerts-rule__active" style={headingColor}>
                <input type="checkbox" checked={isActive} onChange={toggleRule} style={inputStyles}/>
                Активне
            </label>
            <button 
                type="button" 
                className="alerts-rule__delete" 
                onClick={deleteRule}
                style={buttonColor}>
                Видалити
            </button>
        </li>
    )
}

export default AlertRule;