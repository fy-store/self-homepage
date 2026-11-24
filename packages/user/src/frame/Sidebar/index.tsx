import styles from './index.module.scss'
import { Card } from '@/components/Card'
import { Classify } from './Classify'
import { HomeOutlined, StarOutlined, HistoryOutlined } from '@ant-design/icons'
import { useNavigate, useLocation } from 'react-router-dom'
import { Header } from './Header'

function Nav() {
	const navigate = useNavigate()
	const location = useLocation()
	return (
		<div className='mt-16px text-15px'>
			<div
				onClick={() => navigate('/')}
				className={`
					h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px 
					hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
					${location.pathname === '/' ? styles['nav-item-active'] : ''}
				`}
			>
				<HomeOutlined className='mr-5px' />
				<span>我的首页</span>
			</div>
			<div
				onClick={() => navigate('/collect')}
				className={`
					h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px
					hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
					${location.pathname === '/collect' ? styles['nav-item-active'] : ''}
				`}
			>
				<StarOutlined className='mr-5px' />
				<span>个人收藏</span>
			</div>
			<div
				onClick={() => navigate('/recently')}
				className={`
					h-50px line-height-50px pl-12px pr-12px cursor-pointer rounded-6px 
					hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
					${location.pathname === '/recently' ? styles['nav-item-active'] : ''}
				`}
			>
				<HistoryOutlined className='mr-5px' />
				<span>最近使用</span>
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
		<Card className='mt-12px text-14px'>
			{/* <div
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
			</div> */}
			<div
				className='
					line-height-32px pl-12px pr-12px pt-4px pb-4px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
					hover:text-[var(--color-primary)] flex items-center
				'
			>
				<span className=''></span>
				<span className='' onClick={toMail}>
					946686638@qq.com 邮件反馈
				</span>
			</div>
			<div
				className='
					line-height-32px pl-12px pr-12px pt-4px pb-4px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
					hover:text-[var(--color-primary)] flex items-center
				'
			>
				<span className=''></span>
				<span className='' onClick={toIcp}>
					粤ICP备2026181589号-1
				</span>
			</div>
			<div
				className='
					line-height-32px pl-12px pr-12px pt-4px pb-4px cursor-pointer rounded-6px hover:bg-[var(--color-primary-light)] 
					hover:text-[var(--color-primary)] flex items-center
				'
			>
				<span className=''></span>
				<span className='' onClick={toGongAn}>
					粤公网安备44011802001720号
				</span>
			</div>
		</Card>
	)
}

function toMail() {
	window.open('mailto:946686638@qq.com')
}

function toIcp() {
	window.open('https://beian.miit.gov.cn/')
}

function toGongAn() {
	window.open('https://beian.mps.gov.cn/#/query/webSearch?code=44011802001720')
}

export interface SidebarProps {
	className?: string
}
export function Sidebar({ className }: SidebarProps) {
	return (
		<div
			className={`min-h-100dvh flex flex-col shrink-0 w-300px h-100% p-16px border-r-1px border-r-solid border-r-[var(--color-border)] bg-[var(--color-bg)] text-15px ${className}`}
		>
			<Header />
			<Nav />
			<Classify />
			{/* <Tags /> */}
			<Footer />
		</div>
	)
}
