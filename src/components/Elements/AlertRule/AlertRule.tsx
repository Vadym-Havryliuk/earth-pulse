import type { AlertRuleProps } from '../../Pages/AlertsPage/AlertsPage';

import './AlertRule.css';

const AlertRule = ({region, minMagnitude, alertType, isActive, toggleRule, deleteRule}: AlertRuleProps) => {
    return (
        <li className="alerts-rule__rule">
            <b className="alerts-rule__region">{region}</b>
            <span className="alerts-rule__condition">M {minMagnitude}+ · {alertType}</span>
            <label className="alerts-rule__active">
                <input type="checkbox" checked={isActive} onChange={toggleRule}/>
                Активне
            </label>
            <button type="button" className="alerts-rule__delete" onClick={deleteRule}>Видалити</button>
        </li>
    )
}

export default AlertRule;