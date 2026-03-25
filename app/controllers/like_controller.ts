import Tweet from '#models/tweet'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * LikeController handles the toggling of likes on tweets.
 */
export default class LikeController {
    /**
     * POST /tweets/:id/likes
     * Toggle a like on a tweet for the authenticated user.
     */
    async toggle({ params, auth, response }: HttpContext) {
        const user = auth.getUserOrFail()
        const tweet = await Tweet.findOrFail(params.id)

        // Check if the user already liked the tweet
        const hasLiked = await tweet
            .related('likedBy')
            .query()
            .where('user_id', user.id)
            .first()

        if (hasLiked) {
            // If already liked, remove it
            await tweet.related('likedBy').detach([user.id])
        } else {
            // If not liked, add it
            await tweet.related('likedBy').attach([user.id])
        }

        // Redirect back to the previous page
        return response.redirect().back()
    }
}
