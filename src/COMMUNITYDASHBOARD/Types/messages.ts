export type StudentFilterTab = 'All Students' | 'Following' | 'Online' | 'Suggested';

export interface StudentItem {
  id: string;
  name: string;
  department: string;
  role: string;
  avatar: string;
  isOnline?: boolean;
  isFollowing?: boolean;
  isSuggested?: boolean;
}