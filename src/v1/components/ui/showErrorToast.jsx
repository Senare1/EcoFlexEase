import { toast } from 'react-toastify';
import { FaTimesCircle } from 'react-icons/fa';

const showErrorToast = ({ 
  title = "Une erreur est survenue", 
  message = "",
  timer = 5000,
  position = "top-right"
}) => {
  toast.error(
    <div>
      <div className="d-flex align-items-center">
        <FaTimesCircle className="mr-2" size={20} />
        <strong>{title}</strong>
      </div>
      {message && <div className="mt-2">{message}</div>}
    </div>,
    {
      position,
      autoClose: timer,
      hideProgressBar: false,
      closeOnClick: true,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      className: 'bg-danger text-white',
      bodyClassName: 'text-white',
      progressClassName: 'bg-white'
    }
  );
};

export default showErrorToast;