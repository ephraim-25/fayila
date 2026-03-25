import User from '#models/user'
import { signupValidator } from '#validators/user'
import { randomBytes } from 'node:crypto'
import type { HttpContext } from '@adonisjs/core/http'
import logger from '@adonisjs/core/services/logger'

/**
 * RegisterController handles user registration with email verification.
 */
export default class RegisterController {
    /**
     * Display the signup page.
     */
    async create({ view }: HttpContext) {
        return view.render('pages/auth/signup')
    }

    /**
     * Register a new user, generate a verification token,
     * and send a simulated verification email.
     */
    async store({ request, response, auth }: HttpContext) {
        const payload = await request.validateUsing(signupValidator)

        // Generate a random verification token
        const verificationToken = randomBytes(32).toString('hex')

        const user = await User.create({
            ...payload,
            isVerified: false,
            verificationToken,
        })

        // Simulate sending verification email
        const verificationUrl = `/verify-email?token=${verificationToken}`
        logger.info(
            `📧 [SIMULATED EMAIL] Verification email sent to ${user.email}`
        )
        logger.info(`   → Verification URL: ${verificationUrl}`)

        await auth.use('web').login(user)
        response.redirect().toRoute('home')
    }
}
