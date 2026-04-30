const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');
const axios = require('axios');
const cors = require('cors');
require('dotenv').config();

const PORT = process.env.PORT || 5000;
const CLIENT_ID = process.env.CLIENT_ID;
const CLIENT_SECRET = process.env.CLIENT_SECRET;
const REDIRECT_URI = process.env.REDIRECT_URI;
const REACT_APP_URL = process.env.REACT_APP_URL;
const DISCORD_TOKEN = process.env.DISCORD_TOKEN;
const GUILD_ID = process.env.GUILD_ID;

const app = express();
app.use(cors());
app.use(express.json());

app.get('/auth/discord/callback', async (req, res) => {
    const { code } = req.query;

    if (code) {
        try {
            const tokenResponse = await axios.post('https://discord.com/api/oauth2/token',
                new URLSearchParams({
                    client_id: CLIENT_ID,
                    client_secret: CLIENT_SECRET,
                    grant_type: 'authorization_code',
                    code: code,
                    redirect_uri: REDIRECT_URI,
                }), {
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' }
            });

            const accessToken = tokenResponse.data.access_token;

            const userResponse = await axios.get('https://discord.com/api/users/@me', {
                headers: { Authorization: `Bearer ${accessToken}` }
            });

            const { id, username, avatar, global_name } = userResponse.data;
            const profileUrl = `https://cdn.discordapp.com/avatars/${id}/${avatar}.png`;

            let finalNickname = global_name || username;

            try {
                const memberResponse = await axios.get(
                    `https://discord.com/api/guilds/${GUILD_ID}/members/${id}`,
                    {
                        headers: { Authorization: `Bot ${DISCORD_TOKEN}` }
                    }
                );

                if (memberResponse.data.nick) {
                    finalNickname = memberResponse.data.nick;
                }
            } catch (memberError) {
                console.warn("⚠️ 서버 멤버 정보를 가져올 수 없어 기본 이름을 사용합니다.");
            }

            const cleanNickname = finalNickname.replace(/^\[ALT\]\s*/i, "").trim();

            res.redirect(`${REACT_APP_URL}?nickname=${encodeURIComponent(cleanNickname)}&avatar=${profileUrl}`);

        } catch (error) {
            console.error("❌ OAuth2 인증 에러:", error.response?.data || error.message);
            res.status(500).send("인증에 실패했습니다.");
        }
    }
});

app.listen(PORT, () => {
    console.log(`🌐 인증 서버 구동 중: http://localhost:${PORT}`);
});

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
        GatewayIntentBits.GuildMembers,
    ]
});

client.once('ready', () => {
    console.log(`✅ 봇 로그인 성공: ${client.user.tag}`);
});

const CREATE_CHANNEL_IDS = [
    '1494872626940612608',
    '1494872564516917358'
];

client.on('voiceStateUpdate', async (oldState, newState) => {
    if (newState.channelId) {
        console.log(`🔊 입장 시도 채널 ID: ${newState.channelId}`);
    }

    if (CREATE_CHANNEL_IDS.includes(newState.channelId)) {
        try {
            const member = newState.member;
            const guild = newState.guild;

            const newChannel = await guild.channels.create({
                name: `${member.displayName}의 방`,
                type: 2,
                parent: newState.channel.parentId,
            });

            await member.voice.setChannel(newChannel);
            console.log(`✅ ${member.displayName}님을 ${newChannel.parent.name} 카테고리로 이동 완료!`);
        } catch (error) {
            console.error("❌ 채널 생성 에러:", error);
        }
    }

    if (oldState.channel && oldState.channel.name.includes('의 방')) {
        if (oldState.channel.members.size === 0) {
            try {
                await oldState.channel.delete();
                console.log(`🗑️ 빈 채널 삭제 완료: ${oldState.channel.name}`);
            } catch (error) {
                console.error("❌ 채널 삭제 에러:", error);
            }
        }
    }
});

client.login(DISCORD_TOKEN);