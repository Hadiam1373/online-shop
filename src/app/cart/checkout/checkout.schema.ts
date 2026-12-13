import { InferType, object, string } from 'yup';

export const checkoutSchema = object({
    customerName: string().trim().min(2, 'نام باید حداقل ۲ حرف باشد').max(120).required('نام و نام خانوادگی را وارد کنید'),
    customerPhone: string()
        .transform((value: string) =>
            value
                .replace(/[۰-۹]/g, (digit: string) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
                .replace(/[٠-٩]/g, (digit: string) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit))),
        )
        .matches(/^09\d{9}$/, 'شماره موبایل باید با قالب 09xxxxxxxxx وارد شود')
        .required('شماره موبایل برای دریافت لینک پیش‌فاکتور الزامی است'),
});

export type CheckoutFormValues = InferType<typeof checkoutSchema>;
