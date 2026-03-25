import { BaseSchema } from '@adonisjs/lucid/schema'

export default class extends BaseSchema {
    protected tableName = 'likes'

    async up() {
        this.schema.createTable(this.tableName, (table) => {
            table
                .integer('user_id')
                .unsigned()
                .references('id')
                .inTable('users')
                .onDelete('CASCADE')
                .notNullable()
            table
                .integer('tweet_id')
                .unsigned()
                .references('id')
                .inTable('tweets')
                .onDelete('CASCADE')
                .notNullable()

            table.unique(['user_id', 'tweet_id'])
            table.timestamp('created_at').notNullable()
        })
    }

    async down() {
        this.schema.dropTable(this.tableName)
    }
}
