import { useCallback, useEffect, useState } from "react";
import { ReferencePage } from "./pages/ReferencePage";
import { CoastalSpotDetailPage } from "./pages/CoastalSpotDetailPage";

function currentPath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export function App() {
  const [path, setPath] = useState(currentPath);
  const [favorites, setFavorites] = useState<Set<string>>(() => new Set());

  useEffect(() => {
    const handlePopState = () => setPath(currentPath());
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  const navigate = useCallback((href: string) => {
    window.history.pushState({}, "", href);
    setPath(currentPath());
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  function handleFavoriteChange(slug: string, nextValue: boolean) {
    setFavorites((current) => {
      const next = new Set(current);
      if (nextValue) next.add(slug);
      else next.delete(slug);
      return next;
    });
  }

  const detailMatch = path.match(/^\/spots\/([^/]+)$/);

  return detailMatch ? (
    <CoastalSpotDetailPage
      slug={decodeURIComponent(detailMatch[1])}
      favorites={favorites}
      navigate={navigate}
      onFavoriteChange={handleFavoriteChange}
    />
  ) : (
    <ReferencePage
      favorites={favorites}
      navigate={navigate}
      onFavoriteChange={handleFavoriteChange}
    />
  );
}
