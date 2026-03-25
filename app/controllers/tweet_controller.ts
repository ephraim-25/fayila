import Tweet from '#models/tweet'
import { createTweetValidator } from '#validators/tweet'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * TweetController handles creating, deleting, and viewing tweets.
 */
export default class TweetController {
    /**
     * GET /
     * Show the home page with the list of tweets.
     */
    async index({ view }: HttpContext) {
        const tweets = await Tweet.query()
            .whereNull('parentId')
            .preload('user')
            .withCount('replies')
            .withCount('likedBy')
            .orderBy('createdAt', 'desc')

        return view.render('pages/home', { tweets })
    }
    /**
     * POST /tweets
     * Create a new tweet (or reply/retweet if parentId is provided).
     */
    async store({ request, response, auth, session }: HttpContext) {
        const user = auth.getUserOrFail()
        const payload = await request.validateUsing(createTweetValidator)

        // If parentId is provided, verify the parent tweet exists
        if (payload.parentId) {
            const parentTweet = await Tweet.find(payload.parentId)
            if (!parentTweet) {
                session.flash('error', 'Le tweet parent est introuvable.')
                return response.redirect().back()
            }
        }

        const tweet = await Tweet.create({
            userId: user.id,
            content: payload.content,
            imageUrl: payload.imageUrl ?? null,
            parentId: payload.parentId ?? null,
        })

        // If it's a reply, redirect to the parent tweet
        if (tweet.parentId) {
            return response.redirect().toRoute('tweets.show', { id: tweet.parentId })
        }

        session.flash('success', 'Tweet publié avec succès !')
        return response.redirect().toRoute('home')
    }

    /**
     * GET /tweets/:id
     * Show a tweet with its author and replies.
     */
    async show({ params, view }: HttpContext) {
        const tweet = await Tweet.query()
            .where('id', params.id)
            .preload('user')
            .preload('parent', (query) => {
                query.preload('user')
            })
            .preload('replies', (query) => {
                query.preload('user')
                    .withCount('replies')
                    .withCount('likedBy')
                    .orderBy('created_at', 'asc')
            })
            .withCount('replies')
            .withCount('likedBy')
            .firstOrFail()

        return view.render('pages/tweets/show', { tweet })
    }

    /**
     * DELETE /tweets/:id
     * Delete a tweet (only the author can delete their own tweets).
     */
    async destroy({ params, auth, response, session }: HttpContext) {
        const user = auth.getUserOrFail()
        const tweet = await Tweet.findOrFail(params.id)

        // Only the author can delete
        if (tweet.userId !== user.id) {
            session.flash('error', 'Vous ne pouvez supprimer que vos propres tweets.')
            return response.redirect().back()
        }

        await tweet.delete()

        session.flash('success', 'Tweet supprimé.')
        return response.redirect().toRoute('home')
    }
}
