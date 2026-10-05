import type { Classify, CreateClassifyParams, GetClassifyListParams, UpdateClassifyParams } from './types'
import { DbFit, type BaseResult } from '@server/db/connect'
import { tableMap } from '@server/config'
import {
	createClassifyParamsSchema,
	deleteClassifyParamsSchema,
	getClassifyCountParamsSchema,
	getClassifyListParamsSchema,
	getClassifyParamsSchema,
	updateClassifyParamsSchema
} from './schema'
export * from './types'

const classify = tableMap.classify
export class DbClassify extends DbFit {
	create(p: CreateClassifyParams) {
		const params = createClassifyParamsSchema.parse(p)
		return this.query<BaseResult>(
			'insert',
			/*sql*/ `
            	INSERT INTO ${classify.tableName} (name)
            	VALUES (:name)
        	`,
			{
				...params
			}
		)
	}

	del(id: number) {
		const params = deleteClassifyParamsSchema.parse({ id })
		return this.query<void>(
			'void',
			/*sql*/ `
				UPDATE ${classify.tableName} SET delete_time = :deleteTime WHERE id = :id AND delete_time IS NULL
		`,
			{ ...params, deleteTime: new Date() }
		)
	}

	update(p: UpdateClassifyParams) {
		const params = updateClassifyParamsSchema.parse(p)
		return this.query<void>(
			'void',
			/*sql*/ `
				UPDATE ${classify.tableName} SET
					${this.ifNotVoid(params.name, 'name = :name,')}
					update_time = :updateTime
				WHERE id = :id AND delete_time IS NULL
			`,
			{
				...params,
				updateTime: new Date()
			}
		)
	}

	async get(id: number) {
		const params = getClassifyParamsSchema.parse({ id })
		const info = await this.query<Classify>(
			'info',
			/*sql*/ `
            	SELECT id, name, create_time AS createTime
            	FROM ${classify.tableName}
            	WHERE id = :id AND delete_time IS NULL
        	`,
			params
		)
		return info
	}

	async getList(p: GetClassifyListParams) {
		const params = getClassifyListParamsSchema.parse(p)
		const list = await this.query<Classify[]>(
			'list',
			/*sql*/ `
            	SELECT id, name, create_time AS createTime
            	FROM ${classify.tableName}
					WHERE ${this.ifNotVoid(params.name, `name LIKE concat('%', :name, '%') AND`)}
					delete_time IS NULL
					${this.ifel(params.page && params.size, `LIMIT :page, :size`)}
        	`,
			{
				...params,
				page: params.page && params.size ? (params.page - 1) * params.size : void 0,
				size: params.size
			}
		)
		return list
	}

	getCount(p: Omit<GetClassifyListParams, 'page' | 'size'>) {
		const params = getClassifyCountParamsSchema.parse(p)
		return this.query<{ count: number }>(
			'info',
			/*sql*/ `
            	SELECT COUNT(*) as count FROM ${classify.tableName}
					WHERE ${this.ifNotVoid(params.name, `name LIKE concat('%', :name, '%') AND`)}
					delete_time IS NULL
        	`,
			params
		)
	}
}
