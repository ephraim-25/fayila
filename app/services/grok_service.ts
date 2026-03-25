import OpenAI from 'openai'
import env from '#start/env'

/**
 * GrokService integrates with OpenAI to provide Grok-style text generation.
 * It uses a fallback mechanism if no API key is provided, perfect for local dev.
 */
class GrokService {
    private openai: OpenAI | null = null

    constructor() {
        const apiKey = env.get('OPENAI_API_KEY', '')
        if (apiKey) {
            this.openai = new OpenAI({ apiKey })
        }
    }

    /**
     * Generates an impactful tweet based on a user prompt, Grok style.
     */
    async generateTweet(prompt: string): Promise<string> {
        if (!this.openai) {
            // Mock response for development
            return `[Grok Mock] ${prompt} - C'est audacieux, c'est disruptif, c'est exactement ce qu'il fallait dire.`
        }

        try {
            const response = await this.openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content:
                            "Tu es Grok, une IA sarcastique, intelligente et sans filtre. Ton rôle est d'écrire des tweets viraux et impactants de moins de 280 caractères, sans utiliser de hashtags.",
                    },
                    { role: 'user', content: prompt },
                ],
                max_tokens: 100,
            })
            return response.choices[0].message.content || ''
        } catch (error) {
            console.error('Grok Tweet generation failed:', error)
            return 'Erreur de génération. Grok est parti prendre un café ☕.'
        }
    }

    /**
     * Analyzes tweet text and returns suggested hashtags.
     */
    async suggestHashtags(content: string): Promise<string[]> {
        if (!this.openai) {
            return ['#MockGrok', '#AdonisJS', '#TypeScript']
        }

        try {
            const response = await this.openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content:
                            'Tu es Grok. Suggère 3 à 5 hashtags pertinents, percutants et parfois drôles pour ce texte. Renvoie uniquement les hashtags séparés par des espaces.',
                    },
                    { role: 'user', content },
                ],
                max_tokens: 50,
            })
            const text = response.choices[0].message.content || ''
            return text.split(/\s+/).filter((tag) => tag.startsWith('#'))
        } catch (error) {
            console.error('Grok Hashtag generation failed:', error)
            return []
        }
    }

    /**
     * Analyzes a user's recent tweets to determine their style/personality.
     */
    async analyzeProfile(tweets: string[]): Promise<string> {
        if (!tweets.length) {
            return "Profil fantôme détecté 👻. Rien à analyser, cet utilisateur est en mode furtif."
        }

        if (!this.openai) {
            return "🤖 Grok dit : Tu es 80% sarcastique, 15% codeur frustré et 5% génie incompris."
        }

        try {
            const sample = tweets.slice(0, 10).join('\n---\n')
            const response = await this.openai.chat.completions.create({
                model: 'gpt-3.5-turbo',
                messages: [
                    {
                        role: 'system',
                        content:
                            "Tu es Grok. Fais une analyse humoristique et sarcastique d'UNE LIGNE du style de tweet de cet utilisateur basé sur ses récents tweets. Ex: 'Tu es 80% x et 20% y'.",
                    },
                    { role: 'user', content: sample },
                ],
                max_tokens: 80,
            })
            return response.choices[0].message.content || 'Analyse en cours...'
        } catch (error) {
            console.error('Grok Profile analysis failed:', error)
            return 'Style analytique temporairement hors ligne.'
        }
    }
}

export default new GrokService()
