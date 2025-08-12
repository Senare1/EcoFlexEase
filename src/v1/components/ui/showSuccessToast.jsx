// toast.js (fichier utilitaire)
import Swal from 'sweetalert2';

export const showSuccessToast = (options = {}) => {

  Swal.fire({
    position: options.position || 'top-end',
    icon: 'success',
    title: options.title || 'Succès',
    showConfirmButton: false,
    timer: options.timer || 2000,
    toast: true
  });
};

export default showSuccessToast;