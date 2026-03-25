import { BaseSeeder } from '@adonisjs/lucid/seeders'
import User from '#models/user'
import Tweet from '#models/tweet'
import hash from '@adonisjs/core/services/hash'

export default class extends BaseSeeder {
  async run() {
    console.log('Starting generic database seed...')

    // 1. Create a verified admin account
    const admin = await User.create({
      fullName: 'Super Admin',
      username: 'admin',
      email: 'admin@admin.com',
      password: await hash.make('password'),
      bio: 'Administrator of the application.',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Admin',
      isVerified: true,
      isPrivate: false,
    })

    console.log('✅ Admin account created: admin@admin.com / password')

    // 2. Create 10 fake users
    const firstNames = ['John', 'Jane', 'Alice', 'Bob', 'Charlie', 'Emma', 'Liam', 'Olivia', 'Noah', 'Ava']
    const lastNames = ['Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Garcia', 'Miller', 'Davis', 'Rodriguez', 'Martinez']
    const bios = [
      'Just a regular person.', 'Lover of coffee.', 'Developer by day, gamer by night.', 'Exploring the world.',
      'Thoughts and opinions are my own.', 'Tech enthusiast.', 'Foodie!', 'Living my best life.', 'Hello world!', 'AdonisJS fan.'
    ]

    const users = []
    for (let i = 0; i < 10; i++) {
      const fn = firstNames[Math.floor(Math.random() * firstNames.length)]
      const ln = lastNames[Math.floor(Math.random() * lastNames.length)]
      const user = await User.create({
        fullName: `${fn} ${ln}`,
        username: `${fn.toLowerCase()}_${ln.toLowerCase()}_${i}`,
        email: `user${i}@example.com`,
        password: await hash.make('password'),
        bio: bios[Math.floor(Math.random() * bios.length)],
        avatarUrl: `https://api.dicebear.com/7.x/avataaars/svg?seed=${fn}${ln}${i}`,
        isVerified: true,
        isPrivate: false,
      })
      users.push(user)
    }

    console.log('✅ 10 Fake users created.')

    const allUsers = [admin, ...users]

    // 3. Create 50 tweets with likes and hashtags
    const tweetTemplates = [
      'Just set up my new profile! Loving the vibe here. #newhere #vibes',
      'The weather today is amazing. Perfect for a walk. #sunny #weather',
      'Working on a new project using AdonisJS! It is incredibly fast. #AdonisJS #typescript #coding',
      'Does anyone recommend any good books for fiction? #books',
      'Can we all agree that pizza is the best food? #foodie #pizza',
      'Just finished a great workout! #fitness #health',
      'Thinking about learning a new language. Any suggestions? #learning',
      'What a crazy game last night! Did you catch that? #sports',
      'Happy Monday everyone! Let\'s make it a great week. #mondaymotivation',
      'Just discovered a new coffee shop downtown. 10/10 #coffee #local',
      'Who else is excited for the weekend? #friday',
      'My cat just did the funniest thing... #cats #pets',
      'I need a vacation soon! #travel #vacation',
      'Just watched the new movie, highly recommend it! #movies',
      'Tech is evolving so fast these days! #tech #future',
      'Sometimes you just need to relax and do nothing. #selfcare',
      'Trying out a new recipe tonight. Wish me luck! #cooking',
      'Have a great day everyone! #positivevibes',
    ]

    for (let i = 0; i < 50; i++) {
      const randomUser = allUsers[Math.floor(Math.random() * allUsers.length)]
      const template = tweetTemplates[Math.floor(Math.random() * tweetTemplates.length)]

      const tweet = await Tweet.create({
        userId: randomUser.id,
        content: `${template} ${i > 40 ? '🔥' : ''}`.trim(),
        imageUrl: Math.random() > 0.8 ? `https://picsum.photos/seed/${i}/600/400` : null,
      })

      // Add Random Likes
      const numLikes = Math.floor(Math.random() * 6) // 0 to 5 likes
      const likedUsers = [...allUsers].sort(() => 0.5 - Math.random()).slice(0, numLikes)

      if (likedUsers.length > 0) {
        await tweet.related('likedBy').attach(likedUsers.map(u => u.id))
      }
    }

    console.log('✅ 50 Tweets with likes and hashtags created.')
    console.log('🎉 Seeding completed successfully!')
  }
}