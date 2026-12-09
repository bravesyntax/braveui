import type { ChangeEvent, FieldsetHTMLAttributes, HTMLAttributes, InputHTMLAttributes, LabelHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react';
import { cn } from '../lib/cn.js';

export interface FieldStateProps { label: ReactNode; hint?: ReactNode; error?: ReactNode; id?: string; className?: string; }

export function TextField({ label, hint, error, id, className, ...props }: FieldStateProps & InputHTMLAttributes<HTMLInputElement>) {
  const fieldId = id ?? props.name;
  const hintId = fieldId ? `${fieldId}-hint` : undefined;
  const errorId = fieldId && error ? `${fieldId}-error` : undefined;
  return <div className={cn('braveui-field', className)}><label htmlFor={fieldId}>{label}</label><input {...props} id={fieldId} aria-invalid={!!error || undefined} aria-describedby={[hint && hintId, error && errorId].filter(Boolean).join(' ') || undefined} className="braveui-input"/>{hint ? <FieldHint id={hintId}>{hint}</FieldHint> : null}{error ? <FieldError id={errorId}>{error}</FieldError> : null}</div>;
}

export function TextareaField({ label, hint, error, id, className, ...props }: FieldStateProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const fieldId = id ?? props.name;
  return <div className={cn('braveui-field', className)}><label htmlFor={fieldId}>{label}</label><textarea {...props} id={fieldId} aria-invalid={!!error || undefined} className="braveui-input braveui-textarea"/>{hint ? <FieldHint>{hint}</FieldHint> : null}{error ? <FieldError>{error}</FieldError> : null}</div>;
}

export interface CheckboxFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> { label: ReactNode; description?: ReactNode; }
export function CheckboxField({ label, description, className, ...props }: CheckboxFieldProps) {
  return <label className={cn('braveui-check-field', className)}><input {...props} type="checkbox"/><span><strong>{label}</strong>{description ? <small>{description}</small> : null}</span></label>;
}

export function RadioOption({ label, description, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode; description?: ReactNode; className?: string }) {
  return <label className={cn('braveui-check-field', className)}><input {...props} type="radio"/><span><strong>{label}</strong>{description ? <small>{description}</small> : null}</span></label>;
}

export function RadioFieldset({ legend, description, className, children, ...props }: FieldsetHTMLAttributes<HTMLFieldSetElement> & { legend: ReactNode; description?: ReactNode }) {
  return <fieldset {...props} className={cn('braveui-fieldset', className)}><legend>{legend}</legend>{description ? <p className="braveui-field-hint">{description}</p> : null}<div className="braveui-fieldset__options">{children}</div></fieldset>;
}

export function SwitchField({ label, description, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: ReactNode; description?: ReactNode; className?: string }) {
  return <label className={cn('braveui-switch-field', className)}><span><strong>{label}</strong>{description ? <small>{description}</small> : null}</span><input {...props} type="checkbox" role="switch"/><span className="braveui-switch-track" aria-hidden="true"/></label>;
}

export interface SelectOption { value: string; label: ReactNode; disabled?: boolean; }
export interface SelectFieldProps extends Omit<SelectHTMLAttributes<HTMLSelectElement>, 'children' | 'id'>, Omit<FieldStateProps, 'id' | 'className'> { id?: string; options: SelectOption[]; placeholder?: string; }
export function SelectField({ label, hint, error, options, placeholder, id, className, ...props }: SelectFieldProps) {
  const fieldId = id ?? props.name;
  return <div className={cn('braveui-field', className)}><label htmlFor={fieldId}>{label}</label><select {...props} id={fieldId} aria-invalid={!!error || undefined} className="braveui-input">{placeholder ? <option value="">{placeholder}</option> : null}{options.map((option) => <option key={option.value} value={option.value} disabled={option.disabled}>{option.label}</option>)}</select>{hint ? <FieldHint>{hint}</FieldHint> : null}{error ? <FieldError>{error}</FieldError> : null}</div>;
}

export function SearchField({ label, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label: string }) {
  return <label className={cn('braveui-search-field', className)}><span aria-hidden="true">⌕</span><input {...props} type="search" aria-label={props['aria-label'] ?? label} placeholder={props.placeholder ?? label}/></label>;
}

export function NumberField({ label, hint, className, ...props }: FieldStateProps & InputHTMLAttributes<HTMLInputElement>) {
  return <div className={cn('braveui-field', className)}><label htmlFor={props.id ?? props.name}>{label}</label><input {...props} type="number" className="braveui-input"/>{hint ? <FieldHint>{hint}</FieldHint> : null}</div>;
}

export function PasswordField({ label, hint, error, className, ...props }: FieldStateProps & InputHTMLAttributes<HTMLInputElement>) {
  return <div className={cn('braveui-field', className)}><label htmlFor={props.id ?? props.name}>{label}</label><input {...props} type="password" autoComplete={props.autoComplete ?? 'current-password'} aria-invalid={!!error || undefined} className="braveui-input"/>{hint ? <FieldHint>{hint}</FieldHint> : null}{error ? <FieldError>{error}</FieldError> : null}</div>;
}

export function PinInput({ label = 'Verification code', length = 6, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'maxLength' | 'size'> & { label?: string; length?: number }) {
  return <label className={cn('braveui-field', className)}><span>{label}</span><input {...props} type="text" inputMode="numeric" autoComplete="one-time-code" maxLength={length} pattern={`[0-9]{1,${length}}`} aria-label={props['aria-label'] ?? label} className="braveui-pin-input"/></label>;
}

export function RangeField({ label, value, onChange, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'onChange'> & { label: ReactNode; value: number; onChange: (event: ChangeEvent<HTMLInputElement>) => void; className?: string }) {
  return <label className={cn('braveui-range-field', className)}><span>{label}<output>{value}</output></span><input {...props} type="range" value={value} onChange={onChange}/></label>;
}

export function FileDropzone({ label = 'Choose a file or drop it here', helper, className, ...props }: Omit<InputHTMLAttributes<HTMLInputElement>, 'type'> & { label?: ReactNode; helper?: ReactNode }) {
  return <label className={cn('braveui-dropzone', className)}><input {...props} type="file"/><span className="braveui-dropzone__icon" aria-hidden="true">↑</span><strong>{label}</strong>{helper ? <small>{helper}</small> : null}</label>;
}

export function Fieldset({ className, ...props }: FieldsetHTMLAttributes<HTMLFieldSetElement>) { return <fieldset {...props} className={cn('braveui-fieldset', className)} />; }
export function FieldLabel({ className, ...props }: LabelHTMLAttributes<HTMLLabelElement>) { return <label {...props} className={cn('braveui-field-label', className)} />; }
export function FieldHint({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) { return <p {...props} className={cn('braveui-field-hint', className)} />; }
export function FieldError({ className, ...props }: HTMLAttributes<HTMLParagraphElement>) { return <p {...props} role="alert" className={cn('braveui-field-error', className)} />; }

export function FormSection({ title, description, className, children, ...props }: HTMLAttributes<HTMLElement> & { title: ReactNode; description?: ReactNode }) {
  return <section {...props} className={cn('braveui-form-section', className)}><header><h2>{title}</h2>{description ? <p>{description}</p> : null}</header>{children}</section>;
}

export function FormRow({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={cn('braveui-form-row', className)} />; }
export function InputGroup({ className, ...props }: HTMLAttributes<HTMLDivElement>) { return <div {...props} className={cn('braveui-input-group', className)} />; }
export function InputAddon({ className, ...props }: HTMLAttributes<HTMLSpanElement>) { return <span {...props} className={cn('braveui-input-addon', className)} />; }

export interface InputClearButtonProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value'> { value: string; onClear: () => void; label?: string; }
export function InputClearButton({ value, onClear, label = 'Clear input', className, ...props }: InputClearButtonProps) {
  return <span className={cn('braveui-clearable-input', className)}><input {...props} value={value}/>{value ? <button type="button" aria-label={label} onClick={onClear}>×</button> : null}</span>;
}
