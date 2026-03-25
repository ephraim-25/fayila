import User from '#models/user'
import type { HttpContext } from '@adonisjs/core/http'

export default class FollowController {
    /**
     * Follow a user or send a follow request if private.
     */
    async follow({ params, auth, response, session }: HttpContext) {
        const user = auth.getUserOrFail()
        const target = await User.findOrFail(params.id)

        if (user.id === target.id) {
            session.flash('error', 'Vous ne pouvez pas vous suivre vous-même.')
            return response.redirect().back()
        }

        // Unblock implicitly if needed? Or block prevents following.
        const isBlocked = await target.related('blocking').query().where('blocked_id', user.id).first()
        if (isBlocked) {
            session.flash('error', 'Vous ne pouvez pas suivre cet utilisateur.')
            return response.redirect().back()
        }

        // Check if already following
        const isFollowing = await user.related('following').query().where('following_id', target.id).first()
        if (isFollowing) {
            // Unfollow
            await user.related('following').detach([target.id])
            session.flash('success', 'Vous ne suivez plus cet utilisateur.')
            return response.redirect().back()
        }

        if (target.isPrivate) {
            // Send Follow Request
            const existingReq = await user.related('followRequestsSent').query().where('target_id', target.id).first()
            if (existingReq) {
                // Cancel request
                await user.related('followRequestsSent').detach([target.id])
                session.flash('success', 'Demande d\'abonnement annulée.')
            } else {
                await user.related('followRequestsSent').attach([target.id])
                session.flash('success', 'Demande d\'abonnement envoyée.')
            }
        } else {
            // Direct Follow
            await user.related('following').attach([target.id])
            session.flash('success', 'Vous suivez maintenant cet utilisateur.')
        }

        return response.redirect().back()
    }

    /**
     * Accept a follow request.
     */
    async accept({ params, auth, response, session }: HttpContext) {
        const user = auth.getUserOrFail()
        const requester = await User.findOrFail(params.id)

        const request = await user.related('followRequestsReceived').query().where('requester_id', requester.id).first()
        if (request) {
            await user.related('followRequestsReceived').detach([requester.id])
            await requester.related('following').attach([user.id])
            session.flash('success', 'Demande acceptée.')
        }

        return response.redirect().back()
    }

    /**
     * Reject a follow request.
     */
    async reject({ params, auth, response, session }: HttpContext) {
        const user = auth.getUserOrFail()
        await user.related('followRequestsReceived').detach([params.id])
        session.flash('success', 'Demande refusée.')
        return response.redirect().back()
    }
}
