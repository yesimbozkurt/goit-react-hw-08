import { useSelector, useDispatch } from 'react-redux';
import { selectUser } from '../../redux/auth/selectors';
import { logOut } from '../../redux/auth/operations';
import toast from 'react-hot-toast';
import css from './UserMenu.module.css';

const UserMenu = () => {
    const user = useSelector(selectUser);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logOut()).then(() => {
            toast.success('Çıkış yapıldı');
        });
    };

    return (
        <div className={css.userMenu}>
            <span className={css.userInfo}>👋 Merhaba, {user.name || user.email}</span>
            <button onClick={handleLogout} className={css.logoutButton}>Çıkış Yap</button>
        </div>
    );
};

export default UserMenu;
