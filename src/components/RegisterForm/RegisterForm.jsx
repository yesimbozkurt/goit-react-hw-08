import { useDispatch, useSelector } from 'react-redux';
import { useEffect } from 'react';
import { Formik, Form, Field, ErrorMessage } from 'formik';
import { register } from '../../redux/auth/operations';
import { selectIsLoggedIn, selectIsLoading, selectAuthError, selectUser } from '../../redux/auth/selectors';
import { Navigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import * as Yup from 'yup';
import { LuLoader } from 'react-icons/lu';
import css from './RegisterForm.module.css';

const RegisterForm = () => {
    const dispatch = useDispatch();
    const isLoggedIn = useSelector(selectIsLoggedIn);
    const isLoading = useSelector(selectIsLoading);
    const error = useSelector(selectAuthError);
    const user = useSelector(selectUser);

    useEffect(() => {
        if (isLoggedIn) {
            toast.success(`Kayıt başarılı! Hoş geldin ${user.name || user.email}`);
        }
    }, [isLoggedIn, user]);

    if (isLoggedIn) {
        return <Navigate to="/contacts" />;
    }

    const initialValues = {
        name: '',
        email: '',
        password: '',
    };

    const validationSchema = Yup.object({
        name: Yup.string().min(2, 'En az 2 karakter').required('Zorunlu'),
        email: Yup.string().email('Geçersiz email').required('Zorunlu'),
        password: Yup.string().min(6, 'En az 6 karakter').required('Zorunlu'),
    });

    const handleSubmit = (values, { resetForm }) => {
        dispatch(register(values));
        resetForm();
    };

    return (
        <div>
            <h2>Kayıt Ol</h2>
            <Formik initialValues={initialValues} validationSchema={validationSchema} onSubmit={handleSubmit}>
                <Form>
                    <div>
                        <Field name="name" type="text" placeholder="Adınız" autoComplete="name" />
                        <ErrorMessage name="name" component="div" className="error" />
                    </div>

                    <div>
                        <Field name="email" type="email" placeholder="Email" autoComplete="email" />
                        <ErrorMessage name="email" component="div" className="error" />
                    </div>

                    <div>
                        <Field name="password" type="password" placeholder="Şifre" autoComplete="new-password" />
                        <ErrorMessage name="password" component="div" className="error" />
                    </div>

                    <button type="submit" disabled={isLoading}>
                        {isLoading ? <LuLoader className={css.loader} /> : 'Kayıt Ol'}
                    </button>

                    {error && <p className={css.error}>{error}</p>}
                </Form>
            </Formik>
        </div>
    );
};

export default RegisterForm;
