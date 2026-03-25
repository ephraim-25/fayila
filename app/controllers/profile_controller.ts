import User from '#models/user'
import GrokService from '#services/grok_service'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * ProfileController displays user profiles and AI analytics.
 */
export default class ProfileController {
    /**
     * Show a user's profile with their tweets and a dynamic AI summary.
     * GET /users/:username
     */
    async show({ params, view }: HttpContext) {
        const user = await User.findByOrFail('username', params.username)

        // Load their latest 20 tweets directly
        await user.load('tweets', (query) => {
            query
                .whereNull('parent_id')
                .withCount('replies')
                .withCount('likedBy')
                .preload('user')
                .orderBy('created_at', 'desc')
                .limit(20)
        })

        // Prepare tweets text for Grok Analysis
        const tweetTexts = user.tweets.map((t) => t.content)
        const grokAnalysis = await GrokService.analyzeProfile(tweetTexts)

        return view.render('pages/profile', {
            profileUser: user,
            tweets: user.tweets,
            grokAnalysis,
        })
    }
}
