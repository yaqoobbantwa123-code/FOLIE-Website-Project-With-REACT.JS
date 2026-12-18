import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Check, MapPin, Pencil, Plus, Star, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import SEO from '@/components/common/SEO'
import Modal from '@/components/common/Modal'
import EmptyState from '@/components/common/EmptyState'
import Reveal from '@/components/common/Reveal'
import StaggerGroup from '@/components/common/StaggerGroup'
import { useAccountStore } from '@/store/accountStore'
import { cn } from '@/utils/helpers'

const COUNTRIES = ['Ireland', 'United Kingdom', 'France', 'Germany', 'Italy', 'Spain', 'Netherlands', 'Portugal', 'United States', 'Canada', 'Australia']

const schema = z.object({
  label: z.string().min(1, 'Give this address a name.'),
  firstName: z.string().min(2, 'Enter a first name.'),
  lastName: z.string().min(2, 'Enter a last name.'),
  line1: z.string().min(4, 'Enter the street address.'),
  line2: z.string().optional(),
  city: z.string().min(2, 'Enter the city.'),
  postalCode: z.string().min(3, 'Enter the postal code.'),
  country: z.string().min(2, 'Choose a country.'),
  phone: z.string().min(6, 'Enter a contact number.'),
})

const emptyAddress = {
  label: '', firstName: '', lastName: '', line1: '', line2: '', city: '', postalCode: '', country: 'Ireland', phone: '',
}

export default function AccountAddresses() {
  const addresses = useAccountStore((state) => state.addresses)
  const addAddress = useAccountStore((state) => state.addAddress)
  const updateAddress = useAccountStore((state) => state.updateAddress)
  const removeAddress = useAccountStore((state) => state.removeAddress)
  const setDefaultAddress = useAccountStore((state) => state.setDefaultAddress)
  const [open, setOpen] = useState(false)
  const [editing, setEditing] = useState(null)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({ resolver: zodResolver(schema), defaultValues: emptyAddress })

  useEffect(() => {
    if (open) reset(editing || emptyAddress)
  }, [open, editing, reset])

  const openNew = () => {
    setEditing(null)
    setOpen(true)
  }

  const openEdit = (address) => {
    setEditing(address)
    setOpen(true)
  }

  const onSubmit = (data) => {
    if (editing) {
      updateAddress(editing.id, data)
      toast.success('Address updated.')
    } else {
      addAddress(data)
      toast.success('Address saved.')
    }
    setOpen(false)
    setEditing(null)
  }

  return (
    <>
      <SEO title="Saved addresses" noIndex />
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
        <div>
          <Reveal variant="fade-up" y={12} duration={0.7}><p className="eyebrow-accent">Where books arrive</p></Reveal>
          <Reveal variant="fade-up" y={18} delay={0.06} duration={0.8}><h2 className="mt-2 font-serif text-3xl sm:text-4xl">Saved addresses.</h2></Reveal>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="folio-press inline-flex h-10 items-center gap-2 bg-ink px-4 text-[0.58rem] font-semibold uppercase tracking-[0.12em] text-paper transition-colors hover:bg-accent"
        >
          <Plus className="h-3.5 w-3.5" /> Add address
        </button>
      </div>

      {addresses.length === 0 ? (
        <Reveal variant="scale-in" y={14} duration={0.85}>
        <EmptyState
          icon={MapPin}
          title="No addresses saved"
          description="Add a delivery address to make checkout quicker. You can still check out as a guest at any time."
          actionLabel="Add your first address"
          onAction={openNew}
          className="py-14"
        />
        </Reveal>
      ) : (
        <StaggerGroup key={addresses.map((address) => address.id).join('|')} className="mt-6 grid gap-5 sm:grid-cols-2" variant="scale-in" stagger={0.08} y={14} duration={0.8}>
          {addresses.map((address) => (
            <article
              key={address.id}
              className={cn(
                'folio-lift flex flex-col border bg-paper p-5',
                address.isDefault ? 'border-accent/50' : 'border-line',
              )}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="text-[0.52rem] font-semibold uppercase tracking-[0.16em] text-accent">{address.label}</span>
                  <p className="mt-1.5 font-serif text-lg leading-snug">{address.firstName} {address.lastName}</p>
                </div>
                {address.isDefault && (
                  <span className="inline-flex items-center gap-1 border border-olive/40 bg-olive/5 px-2 py-1 text-[0.48rem] font-semibold uppercase tracking-[0.12em] text-olive">
                    <Check className="h-3 w-3" /> Default
                  </span>
                )}
              </div>
              <p className="mt-3 flex-1 text-[0.78rem] leading-relaxed text-muted">
                {address.line1}{address.line2 ? <><br />{address.line2}</> : null}
                <br />{address.city}, {address.postalCode}
                <br />{address.country}
              </p>
              <p className="mt-2 text-[0.68rem] text-faint">{address.phone}</p>

              <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-line pt-4">
                <button type="button" onClick={() => openEdit(address)} className="inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-muted hover:text-ink">
                  <Pencil className="h-3 w-3" /> Edit
                </button>
                {!address.isDefault && (
                  <button
                    type="button"
                    onClick={() => {
                      setDefaultAddress(address.id)
                      toast.success(`${address.label} set as default.`)
                    }}
                    className="inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-muted hover:text-ink"
                  >
                    <Star className="h-3 w-3" /> Make default
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => {
                    removeAddress(address.id)
                    toast.success('Address removed.')
                  }}
                  className="ml-auto inline-flex items-center gap-1.5 text-[0.58rem] font-semibold uppercase tracking-[0.1em] text-faint hover:text-danger"
                >
                  <Trash2 className="h-3 w-3" /> Remove
                </button>
              </div>
            </article>
          ))}
        </StaggerGroup>
      )}

      <Reveal variant="fade-in" y={0} duration={0.7}>
      <p className="mt-6 border border-line bg-surface/40 p-4 text-[0.62rem] leading-relaxed text-faint">
        Addresses are saved in this browser for the demo. No address is transmitted or shared.
      </p>
      </Reveal>

      <Modal open={open} onClose={() => setOpen(false)} title={editing ? 'Edit address' : 'Add an address'} eyebrow="Delivery details" size="md">
        <form onSubmit={handleSubmit(onSubmit)} className="max-h-[70vh] overflow-y-auto p-6 sm:p-8" data-lenis-prevent noValidate>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Address label</label>
              <input {...register('label')} className="field-boxed mt-1" placeholder="Home, studio, parents…" aria-invalid={Boolean(errors.label)} />
              {errors.label && <p className="mt-1 text-[0.68rem] text-danger">{errors.label.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">First name</label>
              <input {...register('firstName')} className="field-boxed mt-1" autoComplete="given-name" />
              {errors.firstName && <p className="mt-1 text-[0.68rem] text-danger">{errors.firstName.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Last name</label>
              <input {...register('lastName')} className="field-boxed mt-1" autoComplete="family-name" />
              {errors.lastName && <p className="mt-1 text-[0.68rem] text-danger">{errors.lastName.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Street address</label>
              <input {...register('line1')} className="field-boxed mt-1" autoComplete="address-line1" />
              {errors.line1 && <p className="mt-1 text-[0.68rem] text-danger">{errors.line1.message}</p>}
            </div>
            <div className="sm:col-span-2">
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Apartment, floor, etc. (optional)</label>
              <input {...register('line2')} className="field-boxed mt-1" autoComplete="address-line2" />
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">City</label>
              <input {...register('city')} className="field-boxed mt-1" autoComplete="address-level2" />
              {errors.city && <p className="mt-1 text-[0.68rem] text-danger">{errors.city.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Postal code</label>
              <input {...register('postalCode')} className="field-boxed mt-1" autoComplete="postal-code" />
              {errors.postalCode && <p className="mt-1 text-[0.68rem] text-danger">{errors.postalCode.message}</p>}
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Country</label>
              <select {...register('country')} className="field-boxed mt-1">
                {COUNTRIES.map((country) => <option key={country} value={country}>{country}</option>)}
              </select>
            </div>
            <div>
              <label className="text-[0.58rem] font-semibold uppercase tracking-[0.14em] text-muted">Phone</label>
              <input {...register('phone')} className="field-boxed mt-1" autoComplete="tel" />
              {errors.phone && <p className="mt-1 text-[0.68rem] text-danger">{errors.phone.message}</p>}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3 border-t border-line pt-5">
            <button type="submit" className="folio-press inline-flex h-11 items-center bg-ink px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-paper transition-colors hover:bg-accent">
              {editing ? 'Save address' : 'Add address'}
            </button>
            <button type="button" onClick={() => setOpen(false)} className="folio-press inline-flex h-11 items-center border border-line px-5 text-[0.62rem] font-semibold uppercase tracking-[0.14em] text-muted hover:border-ink hover:text-ink">
              Cancel
            </button>
          </div>
        </form>
      </Modal>
    </>
  )
}
