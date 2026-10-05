import styles from './index.module.scss'
import { Card } from '@/components/Card'

function Header() {
	return (
		<div className='flex'>
			<img className='w-50px h-50px mr-8px rounded-50% overflow-hidden' src='/favicon.svg' alt='' />
			<div>
				<h1 className='text-24px'>Navigation</h1>
				<div className='text-16px text-[var(--color-text-light)]'>my navigation</div>
			</div>
		</div>
	)
}

function Nav() {
	return (
		<div className='mt-16px'>
			<div
				className={`
					h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px 
					hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
					${styles['nav-item-active']}
				`}
			>
				<span className=''></span>
				<span className=''>home</span>
			</div>
			<div
				className={`
					h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px
					hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
				`}
			>
				<span className=''></span>
				<span className=''>collection</span>
			</div>
			<div
				className={`
					h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px 
					hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
				`}
			>
				<span className=''></span>
				<span className=''>recently used</span>
			</div>
		</div>
	)
}

function Classify() {
	return (
		<div className='flex-1'>
			<div
				className={`
					mt-24px flex justify-between items-center text-15px text-[var(--color-text-light)]
				`}
			>
				<div>分类</div>
				<div className='pl-12px pr-12px cursor-pointer hover:text-[var(--color-primary)] hover:scale-200 transition-all'>+</div>
			</div>
			<div className={`${styles['classify-container']} mt-8px`}>
				<div
					className={`
						${styles['classify-item-active']}
						h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
						hover:text-[var(--color-primary)] flex justify-between items-center
					`}
				>
					<div className=''>
						<span className=''></span>
						<span className=''>dev</span>
					</div>
					<div className=''>10</div>
				</div>
				<div
					className={`
						h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
						hover:text-[var(--color-primary)] flex justify-between items-center
					`}
				>
					<div className=''>
						<span className=''></span>
						<span className=''>dev</span>
					</div>
					<div className=''>10</div>
				</div>
				<div
					className={`
						h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
						hover:text-[var(--color-primary)] flex justify-between items-center
					`}
				>
					<div className=''>
						<span className=''></span>
						<span className=''>dev</span>
					</div>
					<div className=''>10</div>
				</div>
				<div
					className='
						h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
						hover:text-[var(--color-primary)] flex justify-between items-center
					'
				>
					<div className=''>
						<span className=''></span>
						<span className=''>dev</span>
					</div>
					<div className=''>10</div>
				</div>
				<div
					className='
						h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
						hover:text-[var(--color-primary)] flex justify-between items-center
					'
				>
					<div className=''>
						<span className=''></span>
						<span className=''>dev</span>
					</div>
					<div className=''>10</div>
				</div>
			</div>
		</div>
	)
}

function Tags() {
	return (
		<Card className='min-h-120px max-h-500px overflow-auto'>
			<div className='flex justify-between items-center pr-12px text-15px text-[var(--color-text-light)]'>标签</div>
			<div className='mt-12px flex'>
				<div
					className='
						p-4px text-12px cursor-pointer mr-6px mb-6px rounded-8px bg-[var(--color-primary-light)] 
						text-[var(--color-text-light)] border-1px border-solid border-[var(--color-border)]
						hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
					'
				>
					标签dev
				</div>
			</div>
		</Card>
	)
}

function Footer() {
	return (
		<Card className='mt-12px'>
			<div
				className='
					line-height-32px pl-12px pr-12px pt-4px pb-4px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
					hover:text-[var(--color-primary)] flex items-center
				'
			>
				<span className=''></span>
				<span className=''>设置</span>
			</div>
			<div
				className='
					line-height-32px pl-12px pr-12px pt-4px pb-4px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
					hover:text-[var(--color-primary)] flex items-center
				'
			>
				<span className=''></span>
				<span className=''>关于</span>
			</div>
		</Card>
	)
}

export function Sidebar() {
	return (
		<div className='flex flex-col w-300px h-100% p-16px border-r-1px border-r-solid border-r-[var(--color-border)] bg-[var(--color-bg)] text-15px'>
			<Header />
			<Nav />
			<Classify />
			<Tags />
			<Footer />
		</div>
	)
}
