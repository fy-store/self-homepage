import { type HTMLProps, type ReactNode } from 'react'

export interface InputProps extends HTMLProps<HTMLInputElement> {
	startAdornment?: ReactNode
	endAdornment?: ReactNode
	defaultValue?: string
	wrapClassName?: string
	inputClassName?: string
}

export function Input(props: InputProps = {}) {
	const { className = '', inputClassName = '', startAdornment, endAdornment, defaultValue = '', ...inputProps } = props
	return (
		<div className={`flex items-center h-40px border-1px border-solid rounded-4px pl-8px border-[var(--color-border)] [&:has(.input-control:focus)]:border-[var(--color-primary)] ${className}`}>
			<div className='pr-8px'>{startAdornment}</div>
			<input
				className={`flex-1 h-100% input-control ${inputClassName}`}
				{...inputProps}
				defaultValue={props.value === void 0 ? defaultValue : void 0}
				value={props.value === void 0 ? defaultValue : props.value}
			/>
			<div className='pl-8px'>{endAdornment}</div>
		</div>
	)
}
