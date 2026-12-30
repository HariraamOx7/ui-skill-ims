// App-wide toasts on the single react-hot-toast <Toaster> mounted in App.tsx.
// Keeps the react-toastify call shape (toast.error(msg, { toastId, autoClose })).
import hotToast from 'react-hot-toast';
import { Icon } from '../design/icons';

const mapOptions = (options = {}) => {
  const mapped = {};
  if (options.toastId != null) mapped.id = String(options.toastId);
  if (options.autoClose === false) mapped.duration = Infinity;
  else if (typeof options.autoClose === 'number') mapped.duration = options.autoClose;
  return mapped;
};

const infoIcon = <Icon name="info" size={18} className="ims-toast-info" />;
const warnIcon = <Icon name="warning" size={18} className="ims-toast-warning" />;

const warning = (message, options) => hotToast(message, { ...mapOptions(options), icon: warnIcon });

export const toast = Object.assign((message, options) => hotToast(message, mapOptions(options)), {
  success: (message, options) => hotToast.success(message, mapOptions(options)),
  error: (message, options) => hotToast.error(message, { duration: 5000, ...mapOptions(options) }),
  info: (message, options) => hotToast(message, { ...mapOptions(options), icon: infoIcon }),
  warning,
  warn: warning,
  loading: (message, options) => hotToast.loading(message, mapOptions(options)),
  dismiss: (id) => hotToast.dismiss(id == null ? undefined : String(id)),
});

export default toast;
