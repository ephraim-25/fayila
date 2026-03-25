/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/

import { middleware } from '#start/kernel'
import { controllers } from '#generated/controllers'
import router from '@adonisjs/core/services/router'

// Lazy-load controllers
const RegisterController = () => import('#controllers/register_controller')
const VerifyEmailController = () => import('#controllers/verify_email_controller')
const TweetController = () => import('#controllers/tweet_controller')
const TimelineController = () => import('#controllers/timeline_controller')
const LikeController = () => import('#controllers/like_controller')
const ProfileController = () => import('#controllers/profile_controller')
const GrokController = () => import('#controllers/grok_controller')
const HashtagController = () => import('#controllers/hashtag_controller')
const FollowController = () => import('#controllers/follow_controller')
const BlockController = () => import('#controllers/block_controller')

router.get('/', [TweetController, 'index']).as('home')

/**
 * Public Hashtag search
 */
router.get('hashtags/:name', [HashtagController, 'show']).as('hashtags.show')

/**
 * Guest-only routes (unauthenticated users).
 */
router
  .group(() => {
    router.get('signup', [RegisterController, 'create']).as('register.create')
    router.post('signup', [RegisterController, 'store']).as('register.store')

    router.get('login', [controllers.Session, 'create']).as('session.create')
    router.post('login', [controllers.Session, 'store']).as('session.store')
  })
  .use(middleware.guest())

/**
 * Email verification (accessible to authenticated users).
 */
router
  .get('verify-email', [VerifyEmailController, 'handle'])
  .as('verify.email')

/**
 * Authenticated routes.
 */
router
  .group(() => {
    router.post('logout', [controllers.Session, 'destroy']).as('session.destroy')
  })
  .use(middleware.auth())

/**
 * Protected routes requiring email verification.
 * All tweet-related features and timeline go here.
 */
router
  .group(() => {
    // Timeline
    router.get('timeline', [TimelineController, 'index']).as('timeline')

    // Profiles
    router.get('users/:username', [ProfileController, 'show']).as('profile.show')

    // Follows
    router.post('users/:id/follow', [FollowController, 'follow']).as('users.follow')
    router.post('follow-requests/:id/accept', [FollowController, 'accept']).as('follow_requests.accept')
    router.post('follow-requests/:id/reject', [FollowController, 'reject']).as('follow_requests.reject')

    // Blocks
    router.post('users/:id/block', [BlockController, 'toggle']).as('users.block')

    // Tweets
    router.post('tweets', [TweetController, 'store']).as('tweets.store')
    router.get('tweets/:id', [TweetController, 'show']).as('tweets.show')
    router.delete('tweets/:id', [TweetController, 'destroy']).as('tweets.destroy')

    // Likes
    router.post('tweets/:id/likes', [LikeController, 'toggle']).as('tweets.likes.toggle')

    // AI Grok API
    router.post('api/grok/tweet', [GrokController, 'generateTweet']).as('grok.tweet')
    router.post('api/grok/hashtags', [GrokController, 'suggestHashtags']).as('grok.hashtags')
  })
  .use([middleware.auth(), middleware.verified()])

