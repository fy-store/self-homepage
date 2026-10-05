import type { ReactNode } from 'react'

export interface CardProps {
	className?: string
	children?: ReactNode
}

export function Card(props: CardProps) {
	const { className = '', children } = props
	return (
		<div className={`p-12px border-1px border-solid border-[var(--color-border)] rounded-8px ${className}`}>
			{children}
		</div>
	)
}
