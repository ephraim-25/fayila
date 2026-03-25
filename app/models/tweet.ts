import { TweetSchema } from '#database/schema'
import type { BelongsTo, HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import { belongsTo, hasMany, manyToMany } from '@adonisjs/lucid/orm'
import User from '#models/user'

export default class Tweet extends TweetSchema {
    /**
     * The user who authored this tweet.
     */
    @belongsTo(() => User)
    declare user: BelongsTo<typeof User>

    /**
     * The parent tweet (if this is a reply or retweet).
     */
    @belongsTo(() => Tweet, { foreignKey: 'parentId' })
    declare parent: BelongsTo<typeof Tweet>

    /**
     * Replies to this tweet.
     */
    @hasMany(() => Tweet, { foreignKey: 'parentId' })
    declare replies: HasMany<typeof Tweet>

    /**
     * Users who liked this tweet.
     */
    @manyToMany(() => User, {
        pivotTable: 'likes',
        pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
    })
    declare likedBy: ManyToMany<typeof User>
}
