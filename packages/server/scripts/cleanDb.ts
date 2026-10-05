import '@server/polyfills.js'
import '@server/config'
import { sys, tableOptions } from '@server/config'
import { MySQLUtil } from '@server/db/utils'
import type { Column, DefineTableQueryUtilResult, TableListItem } from '@server/db/utils'
import { createInterface } from 'node:readline/promises'
import { styleText } from 'node:util'

const { host, port, database, user, password } = sys.config.mysql.connect
const mysqlUtil = new MySQLUtil({
	poolOptions: {
		host,
		port,
		database,
		user,
		password,
		charset: 'utf8mb4',
		multipleStatements: true,
		waitForConnections: true,
		connectionLimit: 10,
		queueLimit: 0,
		enableKeepAlive: true,
		keepAliveInitialDelay: 0,
		maxIdle: 10,
		idleTimeout: 0
	}
})

/** 是否通过 --force 或 -f 参数跳过确认直接执行 */
const isForce = process.argv.includes('--force') || process.argv.includes('-f')

const divider = '='.repeat(72)

function printBlock(title: string, desc?: string) {
	console.log(`\n${styleText('cyan', divider)}`)
	console.log(styleText('bold', styleText('cyan', `[clean-db] ${title}`)))
	if (desc) {
		console.log(styleText('dim', desc))
	}
	console.log(`${styleText('cyan', divider)}\n`)
}

function printStep(index: number, total: number, tableName: string) {
	const current = String(index).padStart(String(total).length, '0')
	console.log(styleText('yellow', `[${current}/${total}] 正在检查表: ${tableName}`))
}

/** 清理计划 */
interface CleanPlan {
	/** 数据库名称 */
	databaseName: string
	/** 不在配置中, 需要移除的表 */
	extraTables: string[]
	/** 不在配置中, 需要移除的字段 */
	extraColumns: { tableName: string; columnName: string }[]
}

/** 配置期望的数据库结构: 数据库 -> 表 -> 字段集合 */
const expectedDatabases = new Map<string, Map<string, Set<string>>>()

for (const table of tableOptions) {
	let tableMap = expectedDatabases.get(table.databaseName)
	if (!tableMap) {
		tableMap = new Map()
		expectedDatabases.set(table.databaseName, tableMap)
	}

	const expectedColumns = new Set<string>()
	for (const column of table.columns as readonly Column[]) {
		expectedColumns.add(column.name)
		// 索引配置带表达式时会由 defineTable 额外创建生成列, 同样视为配置内字段
		if ('index' in column && column.index && typeof column.index === 'object' && column.index.generated?.expression) {
			expectedColumns.add(column.index.name || `${column.name}_gen`)
		}
	}
	tableMap.set(table.tableName, expectedColumns)
}

const totalTables = [...expectedDatabases.values()].reduce((count, tableMap) => count + tableMap.size, 0)

/** 分析数据库结构, 生成清理计划 */
async function buildPlan(): Promise<CleanPlan[]> {
	const plans: CleanPlan[] = []
	let stepIndex = 0

	for (const [databaseName, tableMap] of expectedDatabases) {
		// 仅处理基础表, 不涉及视图
		const [tableRows] = await mysqlUtil.query<DefineTableQueryUtilResult<TableListItem[]>>(
			/*sql*/ `
				SELECT TABLE_NAME
				FROM INFORMATION_SCHEMA.TABLES
				WHERE TABLE_SCHEMA = :databaseName
				AND TABLE_TYPE = 'BASE TABLE'
			`,
			{ databaseName }
		)

		const plan: CleanPlan = {
			databaseName,
			extraTables: tableRows.map((item) => item.TABLE_NAME).filter((name) => !tableMap.has(name)),
			extraColumns: []
		}

		for (const [tableName, expectedColumns] of tableMap) {
			stepIndex += 1
			printStep(stepIndex, totalTables, tableName)

			const [columnRows] = await mysqlUtil.getColumnList(databaseName, tableName)
			for (const row of columnRows) {
				if (!expectedColumns.has(row.COLUMN_NAME)) {
					plan.extraColumns.push({ tableName, columnName: row.COLUMN_NAME })
				}
			}
		}

		plans.push(plan)
	}

	return plans
}

/** 打印清理计划 */
function printPlan(plans: CleanPlan[]) {
	printBlock('待清理内容', '以下表与字段不在配置中, 移除后不可恢复')

	for (const plan of plans) {
		console.log(styleText('cyan', `数据库: ${plan.databaseName}`))
		if (plan.extraTables.length === 0 && plan.extraColumns.length === 0) {
			console.log(styleText('green', '  结构与配置一致, 无需清理'))
			console.log()
			continue
		}
		for (const tableName of plan.extraTables) {
			console.log(styleText('yellow', `  移除表: ${tableName}`))
		}
		for (const item of plan.extraColumns) {
			console.log(styleText('yellow', `  移除字段: ${item.tableName}.${item.columnName}`))
		}
		console.log()
	}
}

/** 确认是否执行清理 */
async function confirm(): Promise<boolean> {
	if (isForce) {
		console.log(styleText('dim', '已通过 --force 跳过确认'))
		return true
	}

	const rl = createInterface({ input: process.stdin, output: process.stdout })
	try {
		const answer = await rl.question('是否继续执行以上清理操作? 输入 y 确认, 其他输入取消: ')
		return ['y', 'yes'].includes(answer.trim().toLowerCase())
	} finally {
		rl.close()
	}
}

/** 执行清理计划 */
async function execute(plans: CleanPlan[]) {
	const cleanedTables: string[] = []
	const cleanedColumns: string[] = []
	const failures: { target: string; error: unknown }[] = []

	for (const plan of plans) {
		for (const tableName of plan.extraTables) {
			const target = `${plan.databaseName}.${tableName}`
			try {
				await mysqlUtil.deleteTable(plan.databaseName, tableName)
				cleanedTables.push(target)
				console.log(styleText('green', `已移除表: ${target}`))
			} catch (error) {
				failures.push({ target, error })
				console.log(styleText('red', `移除表失败: ${target}`))
			}
		}

		for (const { tableName, columnName } of plan.extraColumns) {
			const target = `${plan.databaseName}.${tableName}.${columnName}`
			try {
				await mysqlUtil.deleteColumn(plan.databaseName, tableName, columnName)
				cleanedColumns.push(target)
				console.log(styleText('green', `已移除字段: ${target}`))
			} catch (error) {
				failures.push({ target, error })
				console.log(styleText('red', `移除字段失败: ${target}`))
			}
		}
	}

	return { cleanedTables, cleanedColumns, failures }
}

async function clean() {
	console.clear()

	printBlock(
		'数据库清理开始',
		`目标库: ${host}:${port}/${[...expectedDatabases.keys()].join(', ')} | 配置表: ${totalTables} 张`
	)

	await mysqlUtil.getConnection()

	const plans = await buildPlan()
	const extraTableCount = plans.reduce((count, plan) => count + plan.extraTables.length, 0)
	const extraColumnCount = plans.reduce((count, plan) => count + plan.extraColumns.length, 0)

	if (extraTableCount === 0 && extraColumnCount === 0) {
		printBlock('数据库清理完成', '数据库中不存在配置之外的表或字段, 无需清理')
		process.exit(0)
	}

	printPlan(plans)

	// 非交互式终端无法确认, 避免静默等待输入
	if (!isForce && !process.stdin.isTTY) {
		printBlock('数据库清理已取消', '当前终端不支持交互式确认, 如需直接执行请附加 --force 或 -f 参数')
		process.exit(1)
	}

	if (!(await confirm())) {
		printBlock('数据库清理已取消', '未对数据库执行任何操作')
		process.exit(0)
	}

	const { cleanedTables, cleanedColumns, failures } = await execute(plans)

	if (failures.length > 0) {
		printBlock('数据库清理部分失败', `共 ${failures.length} 项未能移除, 其余已完成`)
		for (const failure of failures) {
			console.log(styleText('red', failure.target))
			console.log(styleText('dim', `  ${failure.error instanceof Error ? failure.error.message : String(failure.error)}`))
		}
		process.exit(1)
	}

	printBlock('数据库清理完成', `已移除 ${cleanedTables.length} 张表, ${cleanedColumns.length} 个字段`)
	process.exit(0)
}

clean().catch((error) => {
	printBlock('数据库清理失败')
	console.log(styleText('red', error instanceof Error ? (error.stack ?? error.message) : String(error)))
	process.exit(1)
})
