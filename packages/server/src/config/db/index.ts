import { sys } from '@server/config/sys'
import { defineTables, tableDefineToMap } from './utils'
export * from './utils'
export type * from './types'

const { database } = sys.config.mysql.connect

export const tableName = Object.freeze({
	ADMIN: 'admin',
	SESSION_INFO: 'session_info',
	ALI_OSS_UPLOAD_SESSION: 'ali_oss_upload_session',
	CLASSIFY: 'classify',
	LINK: 'link'
})

export const tableOptions = defineTables([
	{
		databaseName: database,
		tableName: tableName.SESSION_INFO,
		comment: '会话表',
		columns: [
			{
				name: 'id',
				type: 'varchar',
				length: 200,
				index: 'primaryKey',
				comment: '会话 ID'
			},
			{
				name: 'value',
				type: 'json',
				comment: '会话数据'
			},
			{
				name: 'create_time',
				type: 'datetime',
				default: 'current_timestamp',
				comment: '创建时间',
				index: 'index'
			},
			{
				name: 'update_time',
				type: 'datetime',
				allowNull: true,
				comment: '更新时间'
			},
			{
				name: 'delete_time',
				type: 'datetime',
				allowNull: true,
				comment: '删除时间',
				index: 'index'
			}
		]
	},
	{
		databaseName: database,
		tableName: tableName.ALI_OSS_UPLOAD_SESSION,
		comment: '阿里云 OSS 分片上传会话表',
		/** 该表使用硬删除策略 */
		columns: [
			{
				name: 'upload_id',
				type: 'varchar',
				length: 500,
				index: 'primaryKey',
				comment: 'OSS Multipart Upload ID'
			},
			{
				name: 'owner_id',
				type: 'varchar',
				length: 64,
				index: 'index',
				comment: '上传会话所属上传者标识(admin/<id> 或 apiClient/<id>)'
			},
			{
				name: 'resume_key',
				type: 'varchar',
				length: 500,
				allowNull: true,
				index: 'unique',
				comment: '包含管理员 ID 的断点续传唯一键'
			},
			{
				name: 'value',
				type: 'json',
				comment: '上传会话数据'
			},
			{
				name: 'create_time',
				type: 'datetime',
				default: 'current_timestamp',
				comment: '创建时间',
				index: 'index'
			},
			{
				name: 'update_time',
				type: 'datetime',
				allowNull: true,
				comment: '更新时间'
			}
		]
	},
	{
		databaseName: database,
		tableName: tableName.ADMIN,
		comment: '管理员表',
		columns: [
			{
				name: 'id',
				type: 'int',
				index: 'primaryKey',
				autoIncrement: true
			},
			{
				name: 'name',
				type: 'varchar',
				length: 10,
				comment: '管理员名称',
				index: 'index'
			},
			{
				name: 'account',
				type: 'varchar',
				length: 20,
				comment: '登录账号',
				index: 'index'
			},
			{
				name: 'password',
				type: 'varchar',
				length: 200,
				comment: '登录密码'
			},
			{
				name: 'is_super',
				type: 'tinyint',
				comment: '是否超级管理员，0 否, 1 是',
				default: 0,
				index: 'index'
			},
			{
				name: 'authority',
				type: 'json',
				comment: '权限配置'
			},
			{
				name: 'remark',
				type: 'varchar',
				length: 500,
				comment: '备注(仅超管可用, 可见)'
			},
			{
				name: 'create_time',
				type: 'datetime',
				comment: '创建时间',
				default: 'current_timestamp'
			},
			{
				name: 'update_time',
				type: 'datetime',
				allowNull: true,
				comment: '更新时间'
			},
			{
				name: 'delete_time',
				type: 'datetime',
				comment: '删除时间',
				allowNull: true,
				index: 'index'
			}
		]
	},
	{
		databaseName: database,
		tableName: tableName.CLASSIFY,
		columns: [
			{
				name: 'id',
				type: 'int',
				index: 'primaryKey',
				autoIncrement: true
			},
			{
				name: 'name',
				type: 'varchar',
				length: 50,
				comment: '分类名称',
				index: 'index'
			},
			{
				name: 'create_time',
				type: 'datetime',
				default: 'current_timestamp',
				comment: '创建时间',
				index: 'index'
			},
			{
				name: 'update_time',
				type: 'datetime',
				allowNull: true,
				comment: '更新时间'
			},
			{
				name: 'delete_time',
				type: 'datetime',
				allowNull: true,
				comment: '删除时间',
				index: 'index'
			}
		]
	},
	{
		databaseName: database,
		tableName: tableName.LINK,
		columns: [
			{
				name: 'id',
				type: 'int',
				index: 'primaryKey',
				autoIncrement: true
			},
			{
				name: 'icon',
				type: 'varchar',
				length: 1000,
				comment: '图标base64',
				allowNull: true
			},
			{
				name: 'title',
				type: 'varchar',
				length: 50,
				comment: '名称',
				index: 'index'
			},
			{
				name: 'blurb',
				type: 'varchar',
				length: 100,
				comment: '简介',
				index: 'index'
			},
			{
				name: 'desc',
				type: 'varchar',
				length: 300,
				comment: '详细描述',
				index: 'index'
			},
			{
				name: 'url',
				type: 'varchar',
				length: 200,
				comment: '链接地址'
			},
			{
				name: 'classify_id',
				type: 'int',
				comment: '分类 ID',
				index: 'index'
			},
			{
				name: 'create_time',
				type: 'datetime',
				default: 'current_timestamp',
				comment: '创建时间',
				index: 'index'
			},
			{
				name: 'update_time',
				type: 'datetime',
				allowNull: true,
				comment: '更新时间'
			},
			{
				name: 'delete_time',
				type: 'datetime',
				allowNull: true,
				comment: '删除时间',
				index: 'index'
			}
		]
	}
])

export const tableMap = tableDefineToMap(tableOptions)
