import { useState } from 'react';
import type { Risk, Action } from '../types/financial.types';

interface RiskMatrixProps {
  criticalRisks: Risk[];
  operationalRisks?: Risk[];
  immediateActions: Action[];
  shortTermActions?: Action[];
}

const RiskMatrix = ({ criticalRisks, operationalRisks, immediateActions, shortTermActions }: RiskMatrixProps) => {
  const [expandedRisks, setExpandedRisks] = useState<Set<number>>(new Set());
  const [expandedActions, setExpandedActions] = useState<Set<number>>(new Set());

  const toggleRisk = (index: number) => {
    const newExpanded = new Set(expandedRisks);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedRisks(newExpanded);
  };

  const toggleAction = (index: number) => {
    const newExpanded = new Set(expandedActions);
    if (newExpanded.has(index)) {
      newExpanded.delete(index);
    } else {
      newExpanded.add(index);
    }
    setExpandedActions(newExpanded);
  };

  const getRiskBgColor = (level: string): string => {
    const levelUpper = level.toUpperCase();
    if (levelUpper.includes('CRITICAL')) return 'bg-status-critical/10 border-status-critical';
    if (levelUpper.includes('HIGH')) return 'bg-danger-red/10 border-danger-red';
    if (levelUpper.includes('MEDIUM')) return 'bg-warning-orange/10 border-warning-orange';
    return 'bg-success-green/10 border-success-green';
  };

  const getRiskTextColor = (level: string): string => {
    const levelUpper = level.toUpperCase();
    if (levelUpper.includes('CRITICAL')) return 'text-status-critical';
    if (levelUpper.includes('HIGH')) return 'text-danger-red';
    if (levelUpper.includes('MEDIUM')) return 'text-warning-orange';
    return 'text-success-green';
  };

  const getActionColor = (priority: string): string => {
    const priorityUpper = priority.toUpperCase();
    if (priorityUpper.includes('CRITICAL')) return 'bg-status-critical text-white';
    if (priorityUpper.includes('HIGH')) return 'bg-danger-red text-white';
    if (priorityUpper.includes('MEDIUM')) return 'bg-warning-orange text-white';
    return 'bg-primary-blue text-white';
  };

  const RiskItem = ({ risk, index }: { risk: Risk; index: number }) => {
    const isExpanded = expandedRisks.has(index);
    return (
      <div className={`border-2 rounded-lg p-4 ${getRiskBgColor(risk.risk_level)}`}>
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className={`px-3 py-1 text-xs font-bold rounded uppercase ${getRiskTextColor(risk.risk_level)}`}>
                {risk.risk_level}
              </span>
              <h4 className="font-semibold text-gray-900">{risk.risk_category}</h4>
            </div>
            <p className="text-sm text-gray-900 mb-2">{risk.description}</p>
            {isExpanded && (
              <div className="mt-3 space-y-2 text-sm">
                <div>
                  <span className="font-medium text-gray-900">Impact:</span>{' '}
                  <span className="text-neutral-gray">{risk.impact}</span>
                </div>
                <div>
                  <span className="font-medium text-gray-900">Mitigation:</span>{' '}
                  <span className="text-neutral-gray">{risk.mitigation}</span>
                </div>
              </div>
            )}
          </div>
          <button
            onClick={() => toggleRisk(index)}
            className="text-primary-blue hover:text-primary-dark text-sm font-medium ml-4"
          >
            {isExpanded ? 'Less' : 'More'}
          </button>
        </div>
      </div>
    );
  };

  const ActionItem = ({ action, index }: { action: Action; index: number }) => {
    const isExpanded = expandedActions.has(index);
    return (
      <div className="border-2 border-border-gray rounded-lg p-4 hover:border-primary-blue transition-colors">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-3 mb-2">
              <span className={`px-3 py-1 text-xs font-bold rounded uppercase ${getActionColor(action.priority)}`}>
                {action.priority}
              </span>
              <h4 className="font-semibold text-gray-900">{action.action}</h4>
            </div>
            <p className="text-sm text-neutral-gray mb-2">{action.description}</p>
            {isExpanded && (
              <div className="mt-3 p-3 bg-success-green/10 border border-success-green/20 rounded">
                <span className="font-medium text-sm text-gray-900">Expected Impact:</span>{' '}
                <span className="text-sm text-neutral-gray">{action.expected_impact}</span>
              </div>
            )}
          </div>
          <button
            onClick={() => toggleAction(index)}
            className="text-primary-blue hover:text-primary-dark text-sm font-medium ml-4"
          >
            {isExpanded ? 'Less' : 'More'}
          </button>
        </div>
      </div>
    );
  };

  return (
    <div className="space-y-6">
      {/* Risk Factors */}
      <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Risk Factors</h2>

        <div className="space-y-3">
          <h3 className="text-md font-semibold text-gray-900">Critical Risks</h3>
          {criticalRisks.map((risk, index) => (
            <RiskItem key={index} risk={risk} index={index} />
          ))}

          {operationalRisks && operationalRisks.length > 0 && (
            <>
              <h3 className="text-md font-semibold text-gray-900 mt-6">Operational Risks</h3>
              {operationalRisks.map((risk, index) => (
                <RiskItem key={index + 1000} risk={risk} index={index + 1000} />
              ))}
            </>
          )}
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-white border border-border-gray rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-bold text-gray-900 mb-4">Recommended Actions</h2>

        <div className="space-y-3">
          <h3 className="text-md font-semibold text-gray-900">Immediate Actions</h3>
          {immediateActions.map((action, index) => (
            <ActionItem key={index} action={action} index={index} />
          ))}

          {shortTermActions && shortTermActions.length > 0 && (
            <>
              <h3 className="text-md font-semibold text-gray-900 mt-6">Short-Term Actions</h3>
              {shortTermActions.map((action, index) => (
                <ActionItem key={index + 1000} action={action} index={index + 1000} />
              ))}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default RiskMatrix;
