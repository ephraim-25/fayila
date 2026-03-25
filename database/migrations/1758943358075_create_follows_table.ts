import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
    protected tableName = 'follows'

    async up() {
        this.schema.createTable(this.tableName, (table) => {
            table
                .integer('follower_id')
                .unsigned()
                .references('id')
                .inTable('users')
                .onDelete('CASCADE')
                .notNullable()
            table
                .integer('following_id')
                .unsigned()
                .references('id')
                .inTable('users')
                .onDelete('CASCADE')
                .notNullable()

            table.unique(['follower_id', 'following_id'])
            table.timestamp('created_at').notNullable()
        })
    }

    async down() {
        this.schema.dropTable(this.tableName)
    }
}
