import type { HttpContext } from '@adonisjs/core/http'
import type { NextFn } from '@adonisjs/core/types/http'

/**
 * Verified middleware ensures the authenticated user has verified
 * their email before accessing protected features (e.g., tweets).
 */
export default class VerifiedMiddleware {
    async handle({ auth, response, session }: HttpContext, next: NextFn) {
        const user = auth.user

        if (!user || !user.isVerified) {
            session.flash(
                'error',
                'Vous devez vérifier votre email avant d\'accéder à cette fonctionnalité.'
            )
            return response.redirect().toRoute('home')
        }

        return next()
    }
}
