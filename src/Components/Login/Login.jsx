import { Field, Form, Formik } from 'formik'
import { useLogin } from '../../Hook/useGetdata'
import { useContext } from 'react';
import UseMohamed, { Mohamed } from '../../context/useContextUser';
import { useNavigate } from 'react-router-dom';
import { OrbitProgress } from 'react-loading-indicators';


function Login() {

    const { oneMe, setOneMe } = useContext( Mohamed );

    const navigate = useNavigate();



    const user = useLogin();

    const initialValues = {
        username: "",
        password: "",
        remember: false
    }

    const onSubmit = ( values ) => {
        console.log( values )
        user.mutate(
            {
                username: values.username,
                password: values.password,
                expiresInMins: 30
                // username: 'emilys',
                // password: 'emilyspass',
                // expiresInMins: 30
            },
            {
                onSuccess: ( data ) => {
                    localStorage.setItem( "user", data.refreshToken )
                    localStorage.setItem( "id", data.id )
                    setOneMe( data.refreshToken )
                    navigate( '/' )
                    console.log( data )
                },
                onError: ( error ) => {
                    console.error( "❌ Login error:", error );
                },
            }
        );

    }




    return (
        <div className=''>
            <section className='bg-stone-500 w-[400px] m-auto px-11 py-5 rounded-2xl'>

                {
                    !user.isPending ?
                        <Formik initialValues={ initialValues } onSubmit={ onSubmit }>
                            <Form className="max-w-sm mx-auto">
                                <div className="mb-5">
                                    <label htmlFor="email" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your email</label>
                                    <Field type="text" name="username" id="email" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" placeholder="name@flowbite.com" />
                                </div>
                                <div className="mb-5">
                                    <label htmlFor="password" className="block mb-2 text-sm font-medium text-gray-900 dark:text-white">Your password</label>
                                    <Field type="password" name="password" id="password" className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-blue-500 focus:border-blue-500 block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white dark:focus:ring-blue-500 dark:focus:border-blue-500" />
                                </div>
                                <div className="flex items-start mb-5">
                                    <div className="flex items-center h-5">
                                        <Field name="remember" id="remember" type="checkbox" className="w-4 h-4 border border-gray-300 rounded-sm bg-gray-50 focus:ring-3 focus:ring-blue-300 dark:bg-gray-700 dark:border-gray-600 dark:focus:ring-blue-600 dark:ring-offset-gray-800 dark:focus:ring-offset-gray-800" />
                                        <label htmlFor="remember" className="ms-2 text-sm font-medium text-gray-900 dark:text-gray-300">Remember me</label>
                                    </div>
                                </div>
                                <button type="submit" className="text-white bg-blue-700 hover:bg-blue-800 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full sm:w-auto px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Submit</button>
                            </Form>
                        </Formik>
                        :
                        <div className='text-center'>
                            <OrbitProgress color={ ["#32cd32", "#327fcd", "#cd32cd", "#cd8032"] } />
                        </div>
                }
            </section>
        </div>
    )
}

export default Login
