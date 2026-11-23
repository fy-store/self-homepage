import { useCurrentUserInfo } from '@/stores'
import { Login } from '@/frame/Login'
import { useState } from 'react'

export function Header() {
	const currentUserInfo = useCurrentUserInfo()
	const { code, data } = currentUserInfo.data ?? {}
	return (
		<div className='flex'>
			<img className='w-50px h-50px mr-8px rounded-50% overflow-hidden' src='/favicon.svg' alt='' />
			<div>
				<h1 className='text-24px'>{code === 0 ? data!.name : <LoginButton />}</h1>
				<div className='text-14px text-[var(--color-text-light)]'>{code === 0 ? data!.remark : '等待您的到来'}</div>
			</div>
		</div>
	)
}

function LoginButton() {
	const [isOpen, setIsOpen] = useState(false)
	return (
		<>
			<div className='text-[var(--color-primary)] cursor-pointer' onClick={() => setIsOpen(true)}>
				登录
			</div>
			<Login isOpen={isOpen} onChange={setIsOpen}></Login>
		</>
	)
}
