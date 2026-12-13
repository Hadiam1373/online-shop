'use client';
import { useLogin } from '@/app/auth/login/login.model';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';
import { Typography } from '@/components/ui/typography';
import { REGEXP_ONLY_DIGITS } from 'input-otp';

const LoginPage = () => {
    const { methods, onSubmit, loginStep, isLoggingIn, isRequestingOtp } = useLogin();
    return (
        <div className='grid grid-cols-1  justify-center items-center min-h-screen w-full max-w-[1280px] mx-auto px-6 md:px-10 lg:px-20 box-border overflow-hidden'>
            {/* <div className='absolute inset-0 -z-10 bg-linear-to-bl from-primary/10 via-background to-background' /> */}

            <Card className='col-span-1 mx-auto w-full max-w-md'>
                <CardHeader>
                    <Typography variant='subtitle1' weight='bold' className='text-foreground'>
                        ورود به حساب کاربری
                    </Typography>
                    <Typography variant='body2' className='text-muted-foreground'>
                        {loginStep === 0
                            ? 'شماره تلفن خود را وارد کنید تا کد ورود دریافت کنید'
                            : 'کد ورود ارسال شده به تلفن همراه خود را وارد کنید'}
                    </Typography>
                </CardHeader>
                <CardContent>
                    <form onSubmit={methods.handleSubmit(onSubmit)} className='flex flex-col gap-4'>
                        {loginStep === 0 ? (
                            <Input
                                {...methods.register('phone')}
                                type='tel'
                                placeholder='شماره تلفن'
                                error={methods.formState.errors.phone?.message}
                                autoComplete='tel'
                            />
                        ) : loginStep === 1 ? (
                            <InputOTP
                                {...methods.register('otp')}
                                onChange={e => methods.setValue('otp', e)}
                                id='digits-only'
                                maxLength={6}
                                pattern={REGEXP_ONLY_DIGITS}
                            >
                                <InputOTPGroup className='mx-auto'>
                                    <InputOTPSlot index={0} />
                                    <InputOTPSlot index={1} />
                                    <InputOTPSlot index={2} />
                                    <InputOTPSlot index={3} />
                                    <InputOTPSlot index={4} />
                                    <InputOTPSlot index={5} />
                                </InputOTPGroup>
                            </InputOTP>
                        ) : null}
                        {loginStep === 1 && methods.formState.errors.otp?.message && (
                            <p className='text-sm text-destructive' role='alert'>
                                {methods.formState.errors.otp.message}
                            </p>
                        )}
                        <Button
                            variant='default'
                            type='submit'
                            className='w-full'
                            disabled={isRequestingOtp || isLoggingIn}
                        >
                            {isRequestingOtp
                                ? 'در حال ارسال کد…'
                                : isLoggingIn
                                  ? 'در حال ورود…'
                                  : loginStep === 0
                                    ? 'ارسال کد ورود'
                                    : 'تأیید کد ورود'}
                        </Button>
                    </form>
                </CardContent>
            </Card>
            {/* <div className='col-span-1 hidden md:flex items-center justify-center'>
                <Image
                    loading='eager'
                    src='/image/logo.webp'
                    width={320}
                    height={320}
                    alt=''
                    className='h-auto w-2/3 object-contain opacity-90'
                />
            </div> */}
        </div>
    );
};
export default LoginPage;
