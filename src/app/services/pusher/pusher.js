import Echo from "laravel-echo"
import Pusher from "pusher-js"
import AppConfig from "src/utils/appConfig"

export const PusherClient = new Pusher(AppConfig.pusherKey, {
    cluster: 'ap2',
    wsHost: AppConfig.pusherAppUrl,
    wsPort: `6001`,
    wssHost: AppConfig.pusherAppUrl,
    wssPort: `6001`,
    enabledTransports: ['ws', 'wss'],
    forceTLS: false,
})

export const echo = new Echo({
    broadcaster: 'pusher',
    client: PusherClient
})