import vine from '@vinejs/vine'

/**
 * Validator for creating/replying to tweets.
 * Content is limited to 280 characters.
 * image_url is optional and must be a valid URL.
 * parent_id is optional (used for replies/retweets).
 */
export const createTweetValidator = vine.create({
    content: vine.string().trim().minLength(1).maxLength(280),
    imageUrl: vine.string().url().nullable().optional(),
    parentId: vine.number().positive().optional(),
})
