import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
  protected tableName = 'users'

  async up() {
    this.schema.createTable(this.tableName, (table) => {
      table.increments('id').notNullable()
      table.string('email', 254).notNullable().unique()
      table.string('password').notNullable()
      table.string('full_name').nullable()
      table.string('username', 100).nullable().unique()
      table.text('bio').nullable()
      table.string('avatar_url').nullable()
      table.boolean('is_verified').defaultTo(false)
      table.boolean('is_private').defaultTo(false)
      table.string('verification_token').nullable()

      table.timestamp('created_at').notNullable()
      table.timestamp('updated_at').nullable()
    })
  }

  async down() {
    this.schema.dropTable(this.tableName)
  }
}
