import { NavLink } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { selectIsLoggedIn, selectUser } from '../../redux/auth/selectors';
import { logOut } from '../../redux/auth/operations';
import toast from 'react-hot-toast';
import css from './Navigation.module.css';

const Navigation = () => {
    const isLoggedIn = useSelector(selectIsLoggedIn);
    const user = useSelector(selectUser);
    const dispatch = useDispatch();

    const handleLogout = () => {
        dispatch(logOut()).then(() => {
            toast.success('Başarıyla çıkış yapıldı');
        });
    };

    return (
        <nav className="navigation">
            <NavLink to="/" className={css.navLink}>Ana Sayfa</NavLink>

            {isLoggedIn ? (
                <>
                    <NavLink to="/contacts" className={css.navLink}>Kişiler</NavLink>
                    <span className={css.navUser}>Merhaba, {user.name || user.email}</span>
                    <button onClick={handleLogout} className={css.navButton}>Çıkış</button>
                </>
            ) : (
                <>
                    <NavLink to="/login" className="nav-link">Giriş</NavLink>
                    <NavLink to="/register" className="nav-link">Kayıt</NavLink>
                </>
            )}
        </nav>
    );
};

export default Navigation;
