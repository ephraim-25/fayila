import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'follow_requests'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.integer('requester_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.integer('target_id').unsigned().references('id').inTable('users').onDelete('CASCADE')
      table.unique(['requester_id', 'target_id'])

      table.timestamp('created_at').notNullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}