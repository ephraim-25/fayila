import Tweet from '#models/tweet'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * TimelineController displays the authenticated user's feed:
 * tweets from users they follow, sorted by date descending.
 */
export default class TimelineController {
    /**
     * GET /timeline
     * Fetch tweets from followed users + own tweets, paginated.
     */
    async index({ auth, view, request }: HttpContext) {
        const user = auth.getUserOrFail()

        // Get IDs of users the current user follows
        const followingRelation = await user.related('following').query().select('id')
        const followingIds = followingRelation.map((u) => u.id)

        // Include the user's own tweets in the timeline
        followingIds.push(user.id)

        const page = request.input('page', 1)
        const limit = 20

        const tweets = await Tweet.query()
            .whereIn('user_id', followingIds)
            .whereNull('parent_id') // Only top-level tweets, not replies
            .preload('user')
            .withCount('replies')
            .withCount('likedBy')
            .orderBy('created_at', 'desc')
            .paginate(page, limit)

        return view.render('pages/timeline', { tweets })
    }
}
