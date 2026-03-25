import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

/**
 * VerifyEmailController handles email verification via token.
 */
export default class VerifyEmailController {
    /**
     * Validate the user's email using the token from the URL.
     */
    async handle({ request, response, session }: HttpContext) {
        const token = request.input('token')

        if (!token) {
            session.flash('error', 'Token de vérification manquant.')
            return response.redirect().toRoute('home')
        }

        const user = await User.findBy('verificationToken', token)

        if (!user) {
            session.flash('error', 'Token de vérification invalide ou expiré.')
            return response.redirect().toRoute('home')
        }

        user.isVerified = true
        user.verificationToken = null
        await user.save()

        session.flash('success', 'Votre email a été vérifié avec succès !')
        return response.redirect().toRoute('home')
    }
}
