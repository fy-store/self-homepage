import { useState } from 'react'
import styles from './index.module.scss'
import { PlusOutlined } from '@ant-design/icons'
import { Form, Modal, Input, message } from 'antd'

export function Classify() {
	return (
		<>
			<div className='flex-1'>
				{/* <div
					className={`
					mt-24px flex justify-between items-center text-15px text-[var(--color-text-light)]
				`}
				>
					<div>分类</div>
					<CreateClassify />
				</div>
				<div className={'text-[var(--color-primary)] mt-8px'}>
					<div
						className={`
						${styles.active}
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
				</div> */}
			</div>
		</>
	)
}

function CreateClassify() {
	const [open, setOpen] = useState(false)
	const [form] = Form.useForm()
	const [messageApi, contextHolder] = message.useMessage()

	function submit() {
		form
			.validateFields()
			.then(values => {
				console.log('form', values)
			})
			.catch(() => {
				messageApi.error('请输入必填项')
			})
	}
	
	return (
		<>
			{contextHolder}
			<div
				className='pl-12px pr-12px cursor-pointer hover:text-[var(--color-primary)] hover:scale-200 transition-all'
				onClick={() => setOpen(true)}
			>
				<PlusOutlined />
			</div>
			<Modal
				title='创建分类'
				open={open}
				onOk={submit}
				onCancel={() => setOpen(false)}
				mask={{ closable: false }}
				focusable={{ focusTriggerAfterClose: false, trap: false }}
				rootClassName={styles.modal}
			>
				<Form form={form}>
					<Form.Item name='name' label='分类名称' rules={[{ required: true, message: '请输入分类名称' }]}>
						<Input placeholder='请输入分类名称' />
					</Form.Item>
				</Form>
			</Modal>
		</>
	)
}
