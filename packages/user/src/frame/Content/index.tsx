import { Card } from '@/components/Card'
import { Input } from '@/components/Input'
import { useState } from 'react'
import SearchIcon from '@/assets/svgIcon/search.svg?react'

function Search() {
	const [keyword, setKeyword] = useState('')
	return (
		<div>
			<Input
				className='w-500px'
				value={keyword}
				onChange={(e) => setKeyword(e.target.value)}
				placeholder='请输入需要检索的内容'
				startAdornment={<SearchIcon className='text-12px' />}
			></Input>
		</div>
	)
}

function Uitls() {
	return (
		<div>
			<span></span>
			<span></span>
		</div>
	)
}

export interface CategoryProps {
	className?: string
}

function Category(props: CategoryProps) {
	const { className = '' } = props
	return (
		<div className={`flex flex-col justify-center ${className}`}>
			<div>分类</div>
			<div className='mt-12px grid grid-cols-[repeat(auto-fill,minmax(200px,1fr))] gap-20px'>
				<Card>
					<div></div>
					<div>
						<div
							className='
								text-15px text-[var(--color-text)] cursor-pointer mr-6px mb-6px
								text-[var(--color-text-light)]
								hover:bg-[var(--color-primary-light)] hover:text-[var(--color-primary)]
							'
							onClick={() => {
								window.open('https://github.com/')
							}}
						>
							github
						</div>
						<div
							className='text-15px text-[var(--color-text)] mr-6px mb-6px text-[var(--color-text-light)]'
						>
							open source code
						</div>
					</div>
				</Card>
			</div>
		</div>
	)
}

export interface ContentProps {
	className?: string
}

export function Content(props: ContentProps) {
	return (
		<div className={`flex flex-col p-20px ${props.className || ''}`}>
			<div className=''>
				<Search />
				<Uitls />
			</div>
			<Category className='mt-20px' />
		</div>
	)
}
