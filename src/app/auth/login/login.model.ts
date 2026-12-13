import { SubmitHandler, useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { useEffect, useState } from 'react';
import { cookieWrapper } from '@/lib/cookie';
import { useRequestOtp, useVerifyOtp } from '@/lib/api/auth/auth.query';
import { useQueryClient } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { otpSchema } from '@/app/auth/login/login.schema';
import { IOtpFormData } from '@/app/auth/login/login.dto';

export const useLogin = () => {
    const { mutateAsync: requestOtp, isPending: isRequestingOtp } = useRequestOtp();
    const { mutateAsync: verifyOtp } = useVerifyOtp();
    const queryClient = useQueryClient();
    const router = useRouter();
    const [loginStep, setLoginStep] = useState<number>(0);
    const [openModal, setOpenModal] = useState(false);
    const [isLoggingIn, setIsLoggingIn] = useState(false);
    const [requestedPhone, setRequestedPhone] = useState('');
    const methods = useForm({
        resolver: yupResolver(otpSchema),
    });

    const onSubmit: SubmitHandler<IOtpFormData> = async data => {
        if (loginStep === 0) {
            if (!data.phone) {
                methods.setError('phone', {
                    message: 'شماره تلفن را وارد کنید.',
                });
                return;
            }
            try {
                await requestOtp({ phone: data.phone });
                setRequestedPhone(data.phone);
                methods.clearErrors();
                setLoginStep(1);
            } catch (error) {
                console.error('Error requesting OTP:', error);
                methods.setError('phone', {
                    message: 'ارسال کد ورود انجام نشد. شماره را بررسی و دوباره تلاش کنید.',
                });
            }
            return;
        }

        if (!data.otp) {
            methods.setError('otp', {
                message: 'کد ارسال‌شده را وارد کنید.',
            });
            return;
        }

        try {
            setIsLoggingIn(true);
            const phone = data.phone || requestedPhone;
            if (!phone) {
                setLoginStep(0);
                methods.setError('phone', { message: 'ابتدا شماره تلفن را وارد کنید.' });
                return;
            }
            const res = await verifyOtp({ code: data.otp, phone });

            cookieWrapper.set('accessToken', res.accessToken, { path: '/' });
            if (res.refreshToken) {
                cookieWrapper.set('refreshToken', res.refreshToken, { path: '/' });
            } else {
                cookieWrapper.delete('refreshToken', { path: '/' });
            }

            queryClient.removeQueries({ queryKey: ['user-profile'], exact: true });
            window.dispatchEvent(new Event('authChange'));

            const role = res.user?.role;
            router.replace(role === 'ADMIN' || role === 'OPERATOR' ? '/admin-dashboard' : '/user-dashboard');

            setLoginStep(0);
            setRequestedPhone('');
            setOpenModal(false);
            methods.reset();
        } catch (error) {
            console.error('Error verifying OTP:', error);
            methods.setError('otp', {
                message: 'کد تأیید معتبر نیست یا منقضی شده است. دوباره تلاش کنید.',
            });
        } finally {
            setIsLoggingIn(false);
        }
    };

    const [isLogin, setIsLogin] = useState<boolean | null>(null);
    useEffect(() => {
        setIsLogin(!!cookieWrapper.get('accessToken'));
    }, [openModal, loginStep]);

    return {
        methods,
        onSubmit,
        loginStep,
        setLoginStep,
        openModal,
        setOpenModal,
        isLogin,
        isLoggingIn,
        isRequestingOtp,
    };
};
