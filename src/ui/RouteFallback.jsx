import { Loader } from '../design/ui';

// Shown while a lazily loaded page or route guard resolves.
export default function RouteFallback({ label = 'Loading workspace', fullScreen = false }) {
  return <Loader variant="page" label={label} fullScreen={fullScreen} />;
}
