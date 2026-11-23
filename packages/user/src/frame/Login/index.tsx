// import { account } from '@/api'
import { persistenceKeys } from '@/config'
import { useRefreshCurrentUserInfo } from '@/stores'
import { Form, Input, Modal, message } from 'antd'
import { useState } from 'react'
// import type { LoginParams } from '@server/api/v1/account'

export interface LoginProps {
	isOpen: boolean
	onChange: (isOpen: boolean) => void
}

export function Login(props: LoginProps) {
	const { isOpen, onChange } = props
	const [form] = Form.useForm<LoginParams>()
	const [confirmLoading, setConfirmLoading] = useState(false)
	const [messageApi, contextHolder] = message.useMessage()
	const refreshCurrentUserInfo = useRefreshCurrentUserInfo()
	const layout = { labelCol: { span: 3 } }

	function cancel() {
		setConfirmLoading(false)
		onChange(false)
	}

	async function submit() {
		let values: LoginParams
		try {
			values = await form.validateFields()
		} catch {
			return
		}

		setConfirmLoading(true)
		try {
			// const res = await account.loginAdmin(values)
			// if (res.code !== 0) {
			// 	messageApi.error(res.msg)
			// 	return
			// }
			// if (res.data?.token) {
			// 	localStorage.setItem(persistenceKeys.token, res.data.token)
			// }
			// await refreshCurrentUserInfo()
			// messageApi.success(res.msg)
			// onChange(false)
			// form.resetFields()
		} finally {
			setConfirmLoading(false)
		}
	}

	return (
		<>
			{contextHolder}
			<Modal
				open={isOpen}
				onOk={submit}
				onCancel={cancel}
				mask={{ closable: false }}
				focusable={{ focusTriggerAfterClose: false, trap: false }}
				title='账号登录'
				confirmLoading={confirmLoading}
			>
				<Form {...layout} form={form}>
					<Form.Item name='account' label='账号' rules={[{ required: true, message: '请输入账号' }]}>
						<Input placeholder='请输入账号' allowClear />
					</Form.Item>
					<Form.Item name='password' label='密码' rules={[{ required: true, message: '请输入密码' }]}>
						<Input.Password placeholder='请输入密码' allowClear />
					</Form.Item>
				</Form>
			</Modal>
		</>
	)
}
