import GrokService from '#services/grok_service'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * GrokController provides API endpoints for the frontend
 * to leverage AI capabilities asynchronously.
 */
export default class GrokController {
    /**
     * Generates a tweet snippet.
     * POST /api/grok/tweet
     */
    async generateTweet({ request, response }: HttpContext) {
        const prompt = request.input('prompt')
        if (!prompt) {
            return response.badRequest({ error: 'Un prompt est requis.' })
        }

        const generated = await GrokService.generateTweet(prompt)
        return response.ok({ text: generated })
    }

    /**
     * Generates hashtag suggestions.
     * POST /api/grok/hashtags
     */
    async suggestHashtags({ request, response }: HttpContext) {
        const content = request.input('content')
        if (!content) {
            return response.badRequest({ error: 'Le contenu est requis.' })
        }

        const hashtags = await GrokService.suggestHashtags(content)
        return response.ok({ hashtags: hashtags.join(' ') })
    }
}
