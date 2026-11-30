export interface DeviceSession {
  id: string;
  name: string;
  browser: string;
  statusText: string;
  location: string;
  isCurrent?: boolean;
  iconType: "windows" | "android" | "mac";
}

export interface SecurityHeaderProps {
  lastChecked: string;
}

export interface PasswordAuthCardProps {
  recoveryEmail: string;
  isEmailVerified: boolean;
  strengthLevel: number;
  strengthLabel: string;
  onChangePassword: () => void;
  onUpdateEmail: () => void;
}

export interface DevicesSessionsCardProps {
  devices: DeviceSession[];
  onRevokeDevice: (deviceId: string) => void;
  onLogoutAllOthers: () => void;
}
