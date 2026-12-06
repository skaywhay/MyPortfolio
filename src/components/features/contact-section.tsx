'use client'

import { useEffect, useRef, useState } from 'react'
import { Send, Github, CheckCircle, Loader2, AlertCircle, Mail, User, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { siteConfig } from '@/data/site'
import { cn } from '@/lib/utils'
import { useLanguage } from '@/context/LanguageContext'
import { FadeInUp, StaggerContainerScroll, StaggerItem, HoverLift, TapScale, Float } from '@/components/ui/motion-primitives'

type FormField = 'name' | 'email' | 'subject' | 'message'
type FieldErrors = Partial<Record<FormField, string>>
type TouchedFields = Partial<Record<FormField, boolean>>

const ALLOWED_SUBJECTS = new Set(['freelance', 'fulltime', 'collaboration', 'other'])
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validateFieldValue(field: FormField, value: string): string | undefined {
  const trimmed = value.trim()
  switch (field) {
    case 'name':
      if (!trimmed) return 'nameRequired'
      if (trimmed.length < 2 || trimmed.length > 100) return 'nameTooShort'
      return undefined
    case 'email':
      if (!trimmed || trimmed.length > 254 || !EMAIL_REGEX.test(trimmed)) return 'emailInvalid'
      return undefined
    case 'subject':
      if (!trimmed || !ALLOWED_SUBJECTS.has(trimmed)) return 'subjectRequired'
      return undefined
    case 'message':
      if (!trimmed) return 'messageRequired'
      if (trimmed.length < 10 || trimmed.length > 2000) return 'messageTooShort'
      return undefined
  }
}

export function ContactSection() {
  const { t } = useLanguage()
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [successMessageKey, setSuccessMessageKey] = useState<string>('contact.form.successMessage')
  const [serverErrorKey, setServerErrorKey] = useState<string>('contact.form.errorMessage')
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({})
  const [touched, setTouched] = useState<TouchedFields>({})
  const [dirty, setDirty] = useState<TouchedFields>({})
  const [liveAnnouncement, setLiveAnnouncement] = useState('')
  const announceTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const formRef = useRef<HTMLFormElement>(null)
  const nameRef = useRef<HTMLInputElement>(null)
  const emailRef = useRef<HTMLInputElement>(null)
  const subjectRef = useRef<HTMLSelectElement>(null)
  const messageRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    return () => {
      if (announceTimerRef.current) clearTimeout(announceTimerRef.current)
    }
  }, [])

  const scheduleAnnouncement = (text: string) => {
    if (announceTimerRef.current) clearTimeout(announceTimerRef.current)
    setLiveAnnouncement('')
    announceTimerRef.current = setTimeout(() => {
      setLiveAnnouncement(text)
    }, 350)
  }

  const focusField = (field: FormField) => {
    const refs: Record<FormField, HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement | null> = {
      name: nameRef.current,
      email: emailRef.current,
      subject: subjectRef.current,
      message: messageRef.current,
    }
    refs[field]?.focus()
  }

  const handleFieldInput = (field: FormField, value: string) => {
    setDirty((prev) => ({ ...prev, [field]: true }))
    if (status === 'success' || status === 'error') {
      setStatus('idle')
    }
    if (touched[field] || fieldErrors[field]) {
      const errorCode = validateFieldValue(field, value)
      setFieldErrors((prev) => {
        const next = { ...prev }
        if (errorCode) next[field] = errorCode
        else delete next[field]
        return next
      })
    }
  }

  const handleFieldBlur = (field: FormField, value: string) => {
    if (!dirty[field] && !touched[field]) return
    setTouched((prev) => ({ ...prev, [field]: true }))
    const errorCode = validateFieldValue(field, value)
    setFieldErrors((prev) => {
      const next = { ...prev }
      if (errorCode) next[field] = errorCode
      else delete next[field]
      return next
    })
    if (errorCode) {
      scheduleAnnouncement(`${t(`contact.form.${field}`)}: ${t(`contact.form.errors.${errorCode}`)}`)
    }
  }

  const handleSelectChange = (value: string) => {
    setDirty((prev) => ({ ...prev, subject: true }))
    setTouched((prev) => ({ ...prev, subject: true }))
    const errorCode = validateFieldValue('subject', value)
    setFieldErrors((prev) => {
      const next = { ...prev }
      if (errorCode) next.subject = errorCode
      else delete next.subject
      return next
    })
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    const payload = {
      name: String(formData.get('name') ?? ''),
      email: String(formData.get('email') ?? ''),
      subject: String(formData.get('subject') ?? ''),
      message: String(formData.get('message') ?? ''),
      website: String(formData.get('website') ?? ''),
    }

    const errors: FieldErrors = {}
    const orderedFields: FormField[] = ['name', 'email', 'subject', 'message']
    for (const field of orderedFields) {
      const code = validateFieldValue(field, payload[field])
      if (code) errors[field] = code
    }

    if (Object.keys(errors).length > 0) {
      setTouched({ name: true, email: true, subject: true, message: true })
      setFieldErrors(errors)
      const firstInvalid = orderedFields.find((f) => errors[f])
      if (firstInvalid) {
        focusField(firstInvalid)
      }
      return
    }

    // Honeypot check (silent success to avoid tipping off bots)
    if (payload.website.trim().length > 0) {
      setSuccessMessageKey('contact.form.successMessage')
      setStatus('success')
      form.reset()
      return
    }

    const contactEndpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT?.trim()

    if (!contactEndpoint) {
      const subjectLabel = t(`contact.form.subjectOptions.${payload.subject}`)
      const mailSubject = encodeURIComponent(`[Portfolio] ${subjectLabel} — ${payload.name}`)
      const mailBody = encodeURIComponent(
        `Name: ${payload.name}\nEmail: ${payload.email}\nTopic: ${subjectLabel}\n\n${payload.message}`
      )
      const mailtoUrl = `mailto:${siteConfig.email}?subject=${mailSubject}&body=${mailBody}`

      setSuccessMessageKey('contact.form.mailtoMessage')
      setStatus('success')
      setFieldErrors({})
      setTouched({})
      setDirty({})
      form.reset()
      setLiveAnnouncement(t('contact.form.mailtoMessage'))
      window.location.href = mailtoUrl
      return
    }

    setStatus('loading')
    setSuccessMessageKey('contact.form.successMessage')
    setServerErrorKey('contact.form.errorMessage')

    try {
      const response = await fetch(contactEndpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: payload.name,
          email: payload.email,
          subject: payload.subject,
          message: payload.message,
        }),
      })

      const result = (await response.json().catch(() => null)) as {
        ok?: boolean
        success?: boolean
        fieldErrors?: Record<string, string>
      } | null

      if (response.status === 400 && result?.fieldErrors) {
        const nextErrors: FieldErrors = {}
        for (const field of orderedFields) {
          if (result.fieldErrors[field]) {
            nextErrors[field] = result.fieldErrors[field]
          }
        }
        setTouched({ name: true, email: true, subject: true, message: true })
        setFieldErrors(nextErrors)
        setStatus('idle')
        const firstInvalid = orderedFields.find((f) => nextErrors[f])
        if (firstInvalid) focusField(firstInvalid)
        return
      }

      if (response.status === 429) {
        setServerErrorKey('contact.form.errors.rateLimited')
        setStatus('error')
        return
      }

      if (!response.ok || result?.ok === false || result?.success === false) {
        setStatus('error')
        return
      }

      setStatus('success')
      setFieldErrors({})
      setTouched({})
      setDirty({})
      form.reset()
      setLiveAnnouncement(t('contact.form.successMessage'))
    } catch {
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="py-20 lg:py-32 px-4 relative overflow-hidden scroll-mt-16">
      {/* Floating background elements */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-20" aria-hidden="true">
        <Float y={[-60, 60, -60]} duration={20} x={[-30, 30, -30]}>
          <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl" />
        </Float>
        <Float y={[40, -40, 40]} duration={15} x={[20, -20, 20]}>
          <div className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full bg-primary/5 blur-3xl" />
        </Float>
      </div>

      <div className="mx-auto max-w-7xl relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Left side - Info */}
          <FadeInUp duration={0.6}>
            <div className="min-w-0">
              <h2 id="contact-heading" className="text-4xl sm:text-5xl font-bold tracking-tight mb-6">
                {t('contact.titleBefore')}
                <span className="text-primary">{t('contact.titleHighlight')}</span>
              </h2>

              <StaggerContainerScroll staggerDelay={0.08}>
                <StaggerItem>
                  <p className="text-lg text-muted-foreground mb-8">{t('contact.subtitle')}</p>
                </StaggerItem>

                <StaggerItem>
                  <div className="space-y-4">
                    <HoverLift lift={-4}>
                      <TapScale scale={0.98}>
                        <a
                          href={siteConfig.links.telegram}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
                        >
                          <div className="p-3 rounded-xl bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-105">
                            <Send className="h-6 w-6" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm text-muted-foreground">{t('contact.contacts.telegram')}</div>
                            <div className="text-foreground group-hover:text-primary transition-colors truncate font-medium">
                              {siteConfig.social.telegram}
                            </div>
                          </div>
                        </a>
                      </TapScale>
                    </HoverLift>

                    <HoverLift lift={-4}>
                      <TapScale scale={0.98}>
                        <a
                          href={siteConfig.links.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-4 p-5 rounded-2xl bg-card border border-border/50 hover:border-primary/30 transition-all group"
                        >
                          <div className="p-3 rounded-xl bg-primary/10 text-primary transition-transform duration-200 group-hover:scale-105">
                            <Github className="h-6 w-6" aria-hidden="true" />
                          </div>
                          <div className="min-w-0">
                            <div className="text-sm text-muted-foreground">{t('contact.contacts.github')}</div>
                            <div className="text-foreground group-hover:text-primary transition-colors truncate font-medium">
                              {siteConfig.social.github}
                            </div>
                          </div>
                        </a>
                      </TapScale>
                    </HoverLift>
                  </div>
                </StaggerItem>

                <StaggerItem>
                  <div className="mt-8 p-5 rounded-2xl bg-card/50 border border-border/50 backdrop-blur-sm">
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <Mail className="h-5 w-5 flex-shrink-0" aria-hidden="true" />
                      <span className="min-w-0">
                        {t('contact.preferEmail')}{' '}
                        <a href={siteConfig.links.email} className="text-primary hover:underline break-all">
                          {siteConfig.email}
                        </a>
                      </span>
                    </div>
                  </div>
                </StaggerItem>
              </StaggerContainerScroll>
            </div>
          </FadeInUp>

          {/* Right side - Form */}
          <FadeInUp delay={0.15} duration={0.6}>
            <div className="group bg-card border border-border/50 rounded-2xl p-6 lg:p-8 min-w-0 relative overflow-hidden transition-shadow duration-300 hover:shadow-2xl hover:shadow-primary/10">
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="relative z-10">
                <h3 id="contact-form-title" className="text-2xl font-semibold mb-6">
                  {t('contact.form.title')}
                </h3>

                {/* Single centralized polite live region for screen reader announcements */}
                <div aria-live="polite" className="sr-only">
                  {liveAnnouncement}
                </div>

                <form
                  ref={formRef}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                  aria-labelledby="contact-form-title"
                  noValidate
                >
                  {/* Honeypot field for spam protection */}
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="website">Website</label>
                    <input
                      type="text"
                      id="website"
                      name="website"
                      tabIndex={-1}
                      autoComplete="off"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div className="relative">
                      <label htmlFor="name" className="block text-sm font-medium mb-2">
                        {t('contact.form.name')} <span className="text-primary" aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <User
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <input
                          ref={nameRef}
                          type="text"
                          id="name"
                          name="name"
                          required
                          minLength={2}
                          maxLength={100}
                          autoComplete="name"
                          enterKeyHint="next"
                          aria-invalid={fieldErrors.name ? 'true' : 'false'}
                          aria-describedby={fieldErrors.name ? 'name-error' : undefined}
                          onChange={(e) => handleFieldInput('name', e.target.value)}
                          onBlur={(e) => handleFieldBlur('name', e.target.value)}
                          className={cn(
                            'w-full min-h-[48px] text-base pl-12 pr-4 py-3 rounded-xl bg-background border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all',
                            fieldErrors.name && 'user-invalid-fallback border-red-500'
                          )}
                          placeholder={t('contact.form.namePlaceholder')}
                          disabled={status === 'loading'}
                        />
                      </div>
                      {fieldErrors.name && (
                        <p id="name-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <span>{t('contact.form.errorPrefix')}</span>
                          <span>{t(`contact.form.errors.${fieldErrors.name}`)}</span>
                        </p>
                      )}
                    </div>

                    <div className="relative">
                      <label htmlFor="email" className="block text-sm font-medium mb-2">
                        {t('contact.form.email')} <span className="text-primary" aria-hidden="true">*</span>
                      </label>
                      <div className="relative">
                        <Mail
                          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
                          aria-hidden="true"
                        />
                        <input
                          ref={emailRef}
                          type="email"
                          id="email"
                          name="email"
                          required
                          maxLength={254}
                          inputMode="email"
                          autoComplete="email"
                          autoCorrect="off"
                          autoCapitalize="none"
                          spellCheck={false}
                          enterKeyHint="next"
                          aria-invalid={fieldErrors.email ? 'true' : 'false'}
                          aria-describedby={fieldErrors.email ? 'email-error' : undefined}
                          onChange={(e) => handleFieldInput('email', e.target.value)}
                          onBlur={(e) => handleFieldBlur('email', e.target.value)}
                          className={cn(
                            'w-full min-h-[48px] text-base pl-12 pr-4 py-3 rounded-xl bg-background border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all',
                            fieldErrors.email && 'user-invalid-fallback border-red-500'
                          )}
                          placeholder={t('contact.form.emailPlaceholder')}
                          disabled={status === 'loading'}
                        />
                      </div>
                      {fieldErrors.email && (
                        <p id="email-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                          <span>{t('contact.form.errorPrefix')}</span>
                          <span>{t(`contact.form.errors.${fieldErrors.email}`)}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="relative">
                    <label htmlFor="subject" className="block text-sm font-medium mb-2">
                      {t('contact.form.subject')} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <div className="relative">
                      <select
                        ref={subjectRef}
                        id="subject"
                        name="subject"
                        required
                        defaultValue=""
                        aria-invalid={fieldErrors.subject ? 'true' : 'false'}
                        aria-describedby={fieldErrors.subject ? 'subject-error' : undefined}
                        onChange={(e) => handleSelectChange(e.target.value)}
                        onBlur={(e) => handleFieldBlur('subject', e.target.value)}
                        className={cn(
                          'w-full min-h-[48px] text-base pl-4 pr-10 py-3 rounded-xl bg-background border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all appearance-none cursor-pointer',
                          fieldErrors.subject && 'user-invalid-fallback border-red-500'
                        )}
                        disabled={status === 'loading'}
                      >
                        <option value="" disabled>
                          {t('contact.form.subjectPlaceholder')}
                        </option>
                        <option value="freelance">{t('contact.form.subjectOptions.freelance')}</option>
                        <option value="fulltime">{t('contact.form.subjectOptions.fulltime')}</option>
                        <option value="collaboration">{t('contact.form.subjectOptions.collaboration')}</option>
                        <option value="other">{t('contact.form.subjectOptions.other')}</option>
                      </select>
                      <ChevronDown
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground"
                        aria-hidden="true"
                      />
                    </div>
                    {fieldErrors.subject && (
                      <p id="subject-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <span>{t('contact.form.errorPrefix')}</span>
                        <span>{t(`contact.form.errors.${fieldErrors.subject}`)}</span>
                      </p>
                    )}
                  </div>

                  <div className="relative">
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      {t('contact.form.message')} <span className="text-primary" aria-hidden="true">*</span>
                    </label>
                    <textarea
                      ref={messageRef}
                      id="message"
                      name="message"
                      rows={5}
                      required
                      minLength={10}
                      maxLength={2000}
                      aria-invalid={fieldErrors.message ? 'true' : 'false'}
                      aria-describedby={fieldErrors.message ? 'message-error' : undefined}
                      onChange={(e) => handleFieldInput('message', e.target.value)}
                      onBlur={(e) => handleFieldBlur('message', e.target.value)}
                      className={cn(
                        'w-full text-base px-4 py-3 rounded-xl bg-background border border-border/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-y font-sans',
                        fieldErrors.message && 'user-invalid-fallback border-red-500'
                      )}
                      placeholder={t('contact.form.messagePlaceholder')}
                      disabled={status === 'loading'}
                    />
                    {fieldErrors.message && (
                      <p id="message-error" className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                        <span>{t('contact.form.errorPrefix')}</span>
                        <span>{t(`contact.form.errors.${fieldErrors.message}`)}</span>
                      </p>
                    )}
                  </div>

                  <TapScale scale={0.98}>
                    <HoverLift lift={-3}>
                      <Button
                        type="submit"
                        className="w-full gap-2 min-h-[48px]"
                        size="lg"
                        disabled={status === 'loading'}
                      >
                        {status === 'loading' && (
                          <span className="inline-flex items-center gap-2">
                            <Loader2 className="h-5 w-5 animate-spin" aria-hidden="true" />
                            <span>{t('contact.form.sending')}</span>
                          </span>
                        )}
                        {status === 'success' && (
                          <span className="inline-flex items-center gap-2">
                            <CheckCircle className="h-5 w-5" aria-hidden="true" />
                            <span>{t('contact.form.success')}</span>
                          </span>
                        )}
                        {status === 'error' && (
                          <span className="inline-flex items-center gap-2">
                            <AlertCircle className="h-5 w-5" aria-hidden="true" />
                            <span>{t('contact.form.error')}</span>
                          </span>
                        )}
                        {status === 'idle' && t('contact.form.submit')}
                      </Button>
                    </HoverLift>
                  </TapScale>

                  {status === 'success' && (
                    <p className="text-center text-sm text-green-500" role="status">
                      {t(successMessageKey)}
                    </p>
                  )}

                  {status === 'error' && (
                    <p className="text-center text-sm text-red-400" role="alert">
                      {t(serverErrorKey)}
                    </p>
                  )}

                  <p className="text-center text-xs text-muted-foreground">
                    {t('contact.form.disclaimer')}
                  </p>
                </form>
              </div>
            </div>
          </FadeInUp>
        </div>
      </div>
    </section>
  )
}
