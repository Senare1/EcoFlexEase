const UserAvatar = ({ user }) => {
  const getInitials = () => {
    if (!user) return '?';
    
    const firstInitial = user.uprenom ? user.uprenom.charAt(0).toUpperCase() : '';
    const lastInitial = user.unom ? user.unom.charAt(0).toUpperCase() : '';
    
    return `${firstInitial}${lastInitial}` || 'Pro';
  };

  return (
    <div 
      className="d-inline-flex align-items-center justify-content-center rounded-circle bg-primary text-white text-uppercase hover-scale"
      style={{
        width: '40px',
        height: '40px',
        fontWeight: '500',
        fontSize: '1rem',
        transition: 'all 0.3s ease'
      }}
      title={user ? `${user.unom} ${user.uprenom} ` : 'Profil'}
    >
      {getInitials()}
    </div>
  );
};

export default UserAvatar;

// CSS pour l'animation
// .hover-scale {
//   transition: transform 0.3s ease;
// }
// .hover-scale:hover {
//   transform: scale(1.1);
// }