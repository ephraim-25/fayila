import { UserSchema } from '#database/schema'
import hash from '@adonisjs/core/services/hash'
import { compose } from '@adonisjs/core/helpers'
import { withAuthFinder } from '@adonisjs/auth/mixins/lucid'
import type { HasMany, ManyToMany } from '@adonisjs/lucid/types/relations'
import { hasMany, manyToMany } from '@adonisjs/lucid/orm'
import Tweet from '#models/tweet'

/**
 * User model represents a user in the application.
 * It extends UserSchema and includes authentication capabilities
 * through the withAuthFinder mixin.
 */
export default class User extends compose(UserSchema, withAuthFinder(hash)) {
  /**
   * A user has many tweets.
   */
  @hasMany(() => Tweet)
  declare tweets: HasMany<typeof Tweet>

  /**
   * A user has many followers (users who follow this user).
   */
  @manyToMany(() => User, {
    pivotTable: 'follows',
    localKey: 'id',
    pivotForeignKey: 'following_id',
    relatedKey: 'id',
    pivotRelatedForeignKey: 'follower_id',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare followers: ManyToMany<typeof User>

  /**
   * A user follows many other users.
   */
  @manyToMany(() => User, {
    pivotTable: 'follows',
    localKey: 'id',
    pivotForeignKey: 'follower_id',
    relatedKey: 'id',
    pivotRelatedForeignKey: 'following_id',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare following: ManyToMany<typeof User>

  /**
   * Tweets liked by this user.
   */
  @manyToMany(() => Tweet, {
    pivotTable: 'likes',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare likedTweets: ManyToMany<typeof Tweet>

  /**
   * Users that this user has blocked.
   */
  @manyToMany(() => User, {
    pivotTable: 'blocks',
    localKey: 'id',
    pivotForeignKey: 'blocker_id',
    relatedKey: 'id',
    pivotRelatedForeignKey: 'blocked_id',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare blocking: ManyToMany<typeof User>

  /**
   * Users that have blocked this user.
   */
  @manyToMany(() => User, {
    pivotTable: 'blocks',
    localKey: 'id',
    pivotForeignKey: 'blocked_id',
    relatedKey: 'id',
    pivotRelatedForeignKey: 'blocker_id',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare blockedBy: ManyToMany<typeof User>

  /**
   * Pending follow requests received by this private user.
   */
  @manyToMany(() => User, {
    pivotTable: 'follow_requests',
    localKey: 'id',
    pivotForeignKey: 'target_id',
    relatedKey: 'id',
    pivotRelatedForeignKey: 'requester_id',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare followRequestsReceived: ManyToMany<typeof User>

  /**
   * Pending follow requests sent by this user.
   */
  @manyToMany(() => User, {
    pivotTable: 'follow_requests',
    localKey: 'id',
    pivotForeignKey: 'requester_id',
    relatedKey: 'id',
    pivotRelatedForeignKey: 'target_id',
    pivotTimestamps: { createdAt: 'created_at', updatedAt: false },
  })
  declare followRequestsSent: ManyToMany<typeof User>

  /**
   * Get the user's initials from their full name or email.
   */
  get initials() {
    const [first, last] = this.fullName ? this.fullName.split(' ') : this.email.split('@')
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    return `${first.slice(0, 2)}`.toUpperCase()
  }
}
