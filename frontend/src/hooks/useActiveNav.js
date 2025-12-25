import { useLocation } from 'react-router-dom';

export function useActiveNav() {
  const location = useLocation();
  return location.pathname;
}
