import { useEffect } from 'react';
import Swal from 'sweetalert2';
import './../../assets/css/toast.css'

const SuccessToast = ({ icon = 'success', title = 'Success', position = 'center', timer = 2000, onClose }) => {
  useEffect(() => {
    const SuccessInstance = Swal.mixin({
      toast: true,
      position: {position},
      iconColor: 'white',
      customClass: {
        popup: 'colored-toast',
      },
      showConfirmButton: false,
      timer: timer,
      timerProgressBar: false,
    });

    SuccessInstance.fire({
      icon: "success",
      title: title,
    }).then(() => {
      if (onClose) onClose(); // Appelle une fonction de rappel si fournie
    });
  }, [icon, title, position, timer, onClose]);

  return null; // Le composant ne rend rien
};

export default SuccessToast;
