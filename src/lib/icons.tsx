import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import {
  faShoppingCart,
  faArrowRight,
  faArrowLeft,
  faTrash,
  faHeart,
  faStar,
  faCheck,
  faClock,
  faEnvelope,
  faDollarSign,
  faChevronRight,
  faHome,
  faBox,
  faLock,
  faPhone,
  faCreditCard,
  faMapMarkerAlt,
  faCity,
  faMapPin,
  faEdit,
  faSignOut,
  faBars,
  faTimes,
  faSearch,
  faUser,
  faChevronDown,
  faCheckCircle,
  faClock as faClockIcon,
  faEnvelopeOpen,
  faExclamationCircle,
  faSpinner,
} from '@fortawesome/free-solid-svg-icons';

export const icons = {
  cart: faShoppingCart,
  arrowRight: faArrowRight,
  arrowLeft: faArrowLeft,
  trash: faTrash,
  heart: faHeart,
  star: faStar,
  check: faCheck,
  clock: faClock,
  envelope: faEnvelope,
  dollar: faDollarSign,
  chevronRight: faChevronRight,
  home: faHome,
  box: faBox,
  lock: faLock,
  phone: faPhone,
  creditCard: faCreditCard,
  mapMarker: faMapMarkerAlt,
  city: faCity,
  mapPin: faMapPin,
  edit: faEdit,
  signOut: faSignOut,
  bars: faBars,
  times: faTimes,
  search: faSearch,
  user: faUser,
  chevronDown: faChevronDown,
  checkCircle: faCheckCircle,
  clockIcon: faClockIcon,
  envelopeOpen: faEnvelopeOpen,
  warning: faExclamationCircle,
  spinner: faSpinner,
};

interface IconProps {
  name: keyof typeof icons;
  className?: string;
  size?: '1x' | '2x' | '3x' | 'lg' | 'xl' | '2xl';
}

export function Icon({ name, className = '', size = '1x' }: IconProps) {
  return (
    <FontAwesomeIcon
      icon={icons[name]}
      className={className}
      size={size}
    />
  );
}
