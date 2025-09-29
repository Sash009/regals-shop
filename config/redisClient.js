const redis = require('redis');

// Ստեղծում ենք Redis client-ը՝ օգտագործելով .env ֆայլի հասցեն
const redisClient = redis.createClient({
    url: process.env.REDIS_URL
});

redisClient.on('error', (err) => console.log('Redis Client Error', err));

// Այս ֆայլը այժմ ինքնուրույն է փորձում միանալ
const initializeRedis = async () => {
    try {
        await redisClient.connect();
        console.log('Redis connected successfully');
    } catch (err) {
        console.error('Could not connect to Redis:', err);
        process.exit(1); // Դադարեցնում ենք հավելվածը, եթե Redis-ը հասանելի չէ
    }
};

initializeRedis();

// Արտահանում ենք միայն պատրաստի client-ը
module.exports = redisClient;