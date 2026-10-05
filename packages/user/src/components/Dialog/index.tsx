import { useEffect, useRef, useState, type ReactNode } from 'react'
import styles from './index.module.scss'

export interface DialogProps {
	isOpen?: boolean
	defaultOpen?: boolean
	onChange?: (state: boolean) => void
	children?: ReactNode
}

export function Dialog({ defaultOpen, isOpen, onChange, children, ...rest }: DialogProps = {}) {
	const dialogRef = useRef<HTMLDialogElement>(null)
	const mountedRef = useRef(false)
	const isControlled = isOpen !== undefined
	const [innerOpen, setInnerOpen] = useState(!!defaultOpen)
	const openState = isControlled ? isOpen : innerOpen

	// 保持最新的 onChange，让后续事件监听器可以不用反复注册
	const onChangeRef = useRef(onChange)
	useEffect(() => {
		onChangeRef.current = onChange
	})

	// React 状态 → DOM
	useEffect(() => {
		const el = dialogRef.current
		if (!el) return

		if (openState && !el.open) {
			el.showModal()
		} else if (!openState && el.open) {
			el.close()
		}

		// 跳过首次初始化
		if (!mountedRef.current) {
			mountedRef.current = true
			return
		}

		if (openState) {
			onChangeRef.current?.(openState)
		}
	}, [openState])

	// DOM → React 状态
	useEffect(() => {
		const el = dialogRef.current
		if (!el) return

		const handleClose = () => {
			if (!isControlled) {
				// 非受控：同步内部状态
				setInnerOpen(false)
			}
			onChangeRef.current?.(false)
		}

		el.addEventListener('close', handleClose)

		return () => {
			el.removeEventListener('close', handleClose)
		}
	}, [isControlled])

	return (
		<dialog className={styles['container']} ref={dialogRef} {...rest}>
			{children}
		</dialog>
	)
}
