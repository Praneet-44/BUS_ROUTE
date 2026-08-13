import React, { useState, useEffect } from 'react';
import { useTransit } from '../../context/TransitContext';
import { Modal } from '../common/Modal';
import { 
  UserCheck, 
  ShieldAlert, 
  Shield, 
  Settings, 
  Lock, 
  User, 
  Key, 
  Bus, 
  ArrowRight, 
  CheckCircle2
} from 'lucide-react';

export const PortalLoginModal = ({ isOpen, onClose, targetRole }) => {
  const { loginUser } = useTransit();

  const [identifier, setIdentifier] = useState('');
  const [password, setPassword] = useState('');
  const [assignedBus, setAssignedBus] = useState('Bus 21B-07 (TN-38-N102)');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (targetRole === 'PASSENGER') {
      setIdentifier('kavitha.passenger@gmail.com');
      setPassword('passenger123');
    } else if (targetRole === 'CONDUCTOR') {
      setIdentifier('COND-21B-07');
      setPassword('conductor123');
    } else if (targetRole === 'OFFICER') {
      setIdentifier('officer.raman@tnstc.cbe');
      setPassword('officer123');
    } else if (targetRole === 'ADMIN') {
      setIdentifier('admin.master@tnstc.cbe');
      setPassword('admin123');
    }
  }, [targetRole]);

  if (!isOpen || !targetRole) return null;

  const getRoleMeta = () => {
    switch (targetRole) {
      case 'PASSENGER':
        return {
          title: 'Passenger Portal Login',
          subtitle: 'Access overcrowding reporting & real-time bus tracking',
          icon: UserCheck,
          defaultName: 'Kavitha R.',
          defaultBadge: 'Passenger Account'
        };
      case 'CONDUCTOR':
        return {
          title: 'Conductor Terminal Login',
          subtitle: 'TNSTC Handheld Alert Verification System',
          icon: ShieldAlert,
          defaultName: 'S. Murugan',
          defaultBadge: 'Conductor ID: COND-21B-07'
        };
      case 'OFFICER':
        return {
          title: 'Transport Officer Control Login',
          subtitle: 'Authorised Transit Control Officer Access Only',
          icon: Shield,
          defaultName: 'Officer K. Raman',
          defaultBadge: 'Badge: OFFIC-CBE-04'
        };
      case 'ADMIN':
        return {
          title: 'System Administration Console Login',
          subtitle: 'Fleet inventory & system route configuration access',
          icon: Settings,
          defaultName: 'Admin Master Control',
          defaultBadge: 'Root Administrator'
        };
      default:
        return { title: 'Portal Login', subtitle: '', icon: Lock };
    }
  };

  const roleMeta = getRoleMeta();
  const Icon = roleMeta.icon;

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      loginUser(targetRole, {
        identifier,
        name: roleMeta.defaultName,
        badge: roleMeta.defaultBadge,
        assignedBus: targetRole === 'CONDUCTOR' ? assignedBus : null
      });
      setIsLoading(false);
      onClose();
    }, 400);
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={roleMeta.title}
      maxWidth="max-w-md"
    >
      <form onSubmit={handleLoginSubmit} className="space-y-4 font-sans text-[#292928]">
        
        {/* Banner */}
        <div className="p-5 rounded-2xl bg-[#292928] text-white space-y-1 shadow-md">
          <div className="flex items-center space-x-2">
            <Icon className="w-5 h-5 text-[#c3f832]" />
            <h4 className="font-black text-base">{roleMeta.title}</h4>
          </div>
          <p className="text-xs text-slate-300 font-medium">{roleMeta.subtitle}</p>
        </div>

        {/* Inputs */}
        <div className="space-y-3 pt-1">
          <div className="space-y-1">
            <label className="text-xs font-black text-slate-700 flex items-center space-x-1">
              <User className="w-3.5 h-3.5 text-[#292928]" />
              <span>{targetRole === 'CONDUCTOR' ? 'Conductor Staff ID / Mobile' : targetRole === 'OFFICER' ? 'Officer Badge ID' : 'Email / Mobile Number'}</span>
            </label>
            <input
              type="text"
              required
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] text-xs font-bold focus:outline-none"
            />
          </div>

          <div className="space-y-1">
            <label className="text-xs font-black text-slate-700 flex items-center space-x-1">
              <Key className="w-3.5 h-3.5 text-[#292928]" />
              <span>Password / Security Access Key</span>
            </label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] text-xs font-bold focus:outline-none"
            />
          </div>

          {targetRole === 'CONDUCTOR' && (
            <div className="space-y-1">
              <label className="text-xs font-black text-slate-700 flex items-center space-x-1">
                <Bus className="w-3.5 h-3.5 text-[#292928]" />
                <span>Assigned Duty Bus</span>
              </label>
              <select
                value={assignedBus}
                onChange={(e) => setAssignedBus(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#f8f8f8] border border-slate-200 text-[#292928] text-xs font-bold focus:outline-none"
              >
                <option value="Bus 21B-07 (TN-38-N102)">Bus 21B-07 (TN-38-N102 - Route 21B)</option>
                <option value="Bus 1A-03 (TN-38-N103)">Bus 1A-03 (TN-38-N103 - Route 1A)</option>
                <option value="Bus 4-02 (TN-38-N104)">Bus 4-02 (TN-38-N104 - Route 4)</option>
              </select>
            </div>
          )}
        </div>

        {/* Demo Auto Fill Hint */}
        <div className="p-3.5 rounded-2xl bg-[#f8f8f8] border border-slate-200 flex items-center justify-between text-xs">
          <span className="text-slate-500 font-medium text-[11px]">Testing demo? Credentials auto-filled.</span>
          <span className="text-emerald-700 font-black text-[10px] flex items-center">
            <CheckCircle2 className="w-3.5 h-3.5 mr-1" />
            Ready to authenticate
          </span>
        </div>

        {/* Action Button */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full py-4 px-4 rounded-2xl bg-[#292928] hover:bg-black text-[#c3f832] font-black text-xs shadow-md transition-all flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <span>Authenticating Credentials...</span>
          ) : (
            <>
              <span>Authenticate & Enter Portal</span>
              <ArrowRight className="w-4 h-4" />
            </>
          )}
        </button>

      </form>
    </Modal>
  );
};
