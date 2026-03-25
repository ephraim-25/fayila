import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class BlockController {
    /**
     * Block or unblock a user.
     */
    async toggle({ params, auth, response, session }: HttpContext) {
        const user = auth.getUserOrFail()
        const target = await User.findOrFail(params.id)

        if (user.id === target.id) {
            session.flash('error', 'Vous ne pouvez pas vous bloquer.')
            return response.redirect().back()
        }

        const isBlocked = await user.related('blocking').query().where('blocked_id', target.id).first()

        if (isBlocked) {
            // Unblock
            await user.related('blocking').detach([target.id])
            session.flash('success', 'Utilisateur débloqué.')
        } else {
            // Block + Remove any mutual follows or requests
            await user.related('blocking').attach([target.id])

            // Remove Follows
            await user.related('following').detach([target.id])
            await target.related('following').detach([user.id])

            // Remove Requests
            await user.related('followRequestsSent').detach([target.id])
            await user.related('followRequestsReceived').detach([target.id])
            await target.related('followRequestsSent').detach([user.id])
            await target.related('followRequestsReceived').detach([user.id])

            session.flash('success', 'Utilisateur bloqué.')
        }

        return response.redirect().toRoute('home')
    }
}
