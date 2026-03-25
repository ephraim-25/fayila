import Tweet from '#models/tweet'
import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * HashtagController displays tweets related to a specific hashtag.
 */
export default class HashtagController {
    async show({ params, auth, view }: HttpContext) {
        const user = auth.user
        const hashtag = params.name
        const hashtagQuery = `%#${hashtag}%`

        let blockedIds: number[] = []

        if (user) {
            // Hide tweets from users who blocked the current user
            const blockedByQuery = await user.related('blockedBy').query().select('id')
            blockedIds = blockedByQuery.map(u => u.id)
        }

        const tweetsQuery = Tweet.query()
            .whereILike('content', hashtagQuery)
            .whereNull('parent_id')
            .preload('user')
            .withCount('replies')
            .withCount('likedBy')
            .orderBy('created_at', 'desc')

        if (blockedIds.length > 0) {
            tweetsQuery.whereNotIn('userId', blockedIds)
        }

        // Exclude private accounts unless followed (simplified logic: exclude all private accounts unless authored by user)
        // To be perfect, we would include followed private accounts, but for hashtag public search, excluding all private is standard.
        // For this prototype, we'll exclude all private users from hashtag search to respect fundamental privacy,
        // except if the viewing user is logged in, we can include private users they follow.

        if (user) {
            const followingQuery = await user.related('following').query().select('id')
            const followingIds = followingQuery.map(u => u.id)
            followingIds.push(user.id)

            tweetsQuery.whereHas('user', (query) => {
                query.where('is_private', false).orWhereIn('id', followingIds)
            })
        } else {
            // Guest
            tweetsQuery.whereHas('user', (query) => {
                query.where('is_private', false)
            })
        }

        const tweets = await tweetsQuery.paginate(1, 20)

        return view.render('pages/hashtags/show', {
            hashtag,
            tweets
        })
    }
}
