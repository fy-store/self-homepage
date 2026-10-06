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

		// 关闭动画结束后再真正 close
		const handleAnimationEnd = () => {
			el.classList.remove(styles['closing'])
			el.close()
		}

		if (openState) {
			el.classList.remove(styles['closing'])
			if (!el.open) {
				el.showModal()
			}
		} else if (el.open) {
			el.classList.add(styles['closing'])
			el.addEventListener('animationend', handleAnimationEnd, { once: true })
		}

		// 跳过首次初始化
		if (!mountedRef.current) {
			mountedRef.current = true
			return
		}

		if (openState) {
			onChangeRef.current?.(openState)
		}

		return () => {
			el.removeEventListener('animationend', handleAnimationEnd)
		}
	}, [openState])

	// DOM → React 状态
	useEffect(() => {
		const el = dialogRef.current
		if (!el) return

		// ESC 关闭：拦下默认行为，交给关闭动画处理
		const handleCancel = (event: Event) => {
			event.preventDefault()
			// el.classList.remove(styles['closing'])
			if (!isControlled) {
				// 非受控：同步内部状态
				setInnerOpen(false)
			} else {
				// 抛出事件由外面处理
				onChangeRef.current?.(false)
			}
		}

		el.addEventListener('cancel', handleCancel)

		return () => {
			el.removeEventListener('cancel', handleCancel)
		}
	}, [isControlled])

	return (
		<dialog className={styles['container']} ref={dialogRef} {...rest}>
			{children}
		</dialog>
	)
}
