"use client"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Send } from "lucide-react"
import { Label } from "@/components/ui/label"
import { useTranslation } from "react-i18next"
import Link from "next/link"
import { useLocalizedPath } from "@/i18n/useLocale"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { useContactForm } from "@/app/[lang]/_lib/useContactForm"
import { track } from "@/lib/analytics"

export default function ContactForm() {
    const { t } = useTranslation()
    const localizedPath = useLocalizedPath()
    const mutation = useContactForm()

    const schema = z.object({
        name: z.string().min(1, t('contact.validation.name_required')),
        email: z.string().email(t('contact.validation.email_required')),
        phone: z.string().optional(),
        message: z.string().min(10, t('contact.validation.message_min')),
    })

    type FormData = z.infer<typeof schema>

    const { register, handleSubmit, reset, formState: { errors } } = useForm<FormData>({
        resolver: zodResolver(schema),
    })

    const onSubmit = (data: FormData) => {
        track('contact_form_submit')
        mutation.mutate(data, {
            onSuccess: () => {
                track('contact_form_success')
                reset()
            },
            onError: () => track('contact_form_error'),
        })
    }

    const fieldClassName = "vitrine-plate h-11 rounded-xl text-base text-foreground shadow-none placeholder:text-muted-foreground/80 focus-visible:border-teal focus-visible:ring-0 md:text-sm"
    const labelClassName = "text-sm font-medium leading-6 text-foreground"

    return (
        <section id="contact" className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 md:py-28 lg:px-8">
            <div className="vitrine grid gap-12 p-7 sm:p-10 lg:grid-cols-11 lg:gap-6 lg:p-14">
                <div className="flex flex-col justify-between gap-10 lg:col-span-5 lg:pr-10">
                    <div>
                        <h2 className="text-balance text-4xl font-semibold leading-[1.02] tracking-[-0.03em] md:text-5xl">
                            {t('contact.headline_1')}{" "}
                            <span className="text-[hsl(var(--primary-ink))]">{t('contact.headline_2')}</span>
                        </h2>
                        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-muted-foreground">
                            {t('contact.subtext')}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <p className="max-w-[48ch] text-muted-foreground">
                            {t('contact.questions_body')}{" "}
                            <a
                                href="mailto:info@luka-lta.dev"
                                className="font-medium text-foreground underline decoration-[hsl(var(--case-edge))] underline-offset-4 transition-colors hover:decoration-teal"
                            >
                                info@luka-lta.dev
                            </a>
                        </p>
                    </div>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="grid gap-5 lg:col-span-6"
                    aria-label={t('contact.submit')}
                    noValidate
                >
                    {mutation.isSuccess && (
                        <div role="status" className="rounded-xl border border-teal/40 bg-teal/10 px-4 py-3 text-sm text-foreground">
                            {t('contact.success')}
                        </div>
                    )}
                    {mutation.isError && (
                        <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
                            {t('contact.error')}
                        </div>
                    )}

                    <div className="grid gap-5 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="name" className={labelClassName}>{t('contact.label_name')}</Label>
                            <Input
                                id="name"
                                type="text"
                                placeholder={t('contact.placeholder_name')}
                                {...register('name')}
                                className={fieldClassName}
                                autoComplete="name"
                                aria-required="true"
                                aria-invalid={errors.name ? true : undefined}
                            />
                            {errors.name && <p className="text-sm text-destructive">{errors.name.message}</p>}
                        </div>

                        <div className="space-y-2">
                            <Label htmlFor="email" className={labelClassName}>{t('contact.label_email')}</Label>
                            <Input
                                id="email"
                                type="email"
                                placeholder={t('contact.placeholder_email')}
                                {...register('email')}
                                className={fieldClassName}
                                autoComplete="email"
                                aria-required="true"
                                aria-invalid={errors.email ? true : undefined}
                            />
                            {errors.email && <p className="text-sm text-destructive">{errors.email.message}</p>}
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="phone" className={labelClassName}>{t('contact.label_phone')}</Label>
                        <Input
                            id="phone"
                            type="tel"
                            placeholder={t('contact.placeholder_phone')}
                            {...register('phone')}
                            className={fieldClassName}
                            autoComplete="tel"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label htmlFor="message" className={labelClassName}>{t('contact.label_message')}</Label>
                        <Textarea
                            id="message"
                            placeholder={t('contact.placeholder_message')}
                            {...register('message')}
                            className={`${fieldClassName} h-auto min-h-[160px] py-3`}
                            aria-required="true"
                            aria-invalid={errors.message ? true : undefined}
                        />
                        {errors.message && <p className="text-sm text-destructive">{errors.message.message}</p>}
                    </div>

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                        <p className="max-w-[40ch] text-sm text-muted-foreground">
                            {t('contact.privacy_text')}{" "}
                            <Link
                                href={localizedPath('/privacy')}
                                className="text-foreground underline decoration-[hsl(var(--case-edge))] underline-offset-4 transition-colors hover:decoration-teal"
                            >
                                {t('contact.privacy_link')}
                            </Link>
                            .
                        </p>
                        <Button
                            type="submit"
                            size="lg"
                            disabled={mutation.isPending}
                            className="gap-2 rounded-full px-7 font-semibold disabled:opacity-60"
                        >
                            {mutation.isPending ? t('contact.sending') : t('contact.submit')}
                            {!mutation.isPending && <Send className="h-4 w-4" aria-hidden />}
                        </Button>
                    </div>
                </form>
            </div>
        </section>
    )
}
