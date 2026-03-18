import { useNavigate } from "react-router";
import { useCallback } from "react";
import { ROUTE_PATHS } from "../constants/routes";

/**
 * Bridge hook: converts legacy route names (e.g. "dashboard") to URL paths
 * and navigates using React Router. This lets existing components continue
 * using `onNavigate("route-name")` without modification.
 */
export function useAppNavigate() {
  const navigate = useNavigate();

  return useCallback(
    (page: string) => {
      const path = ROUTE_PATHS[page] || `/${page}`;
      navigate(path);
    },
    [navigate],
  );
}
