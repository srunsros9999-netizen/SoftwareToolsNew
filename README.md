# Software Tools

វេបសាយលក់កម្មវិធី Premium និងសេវាកម្ម Boost Page (host លើ Vercel)។

- `script.js`៖ បញ្ជីផលិតផល តម្លៃ កន្ត្រក និងការបញ្ជាទិញ
- `api/visit.js`៖ រាប់អ្នកចូលមើល
- `api/notify.js`៖ ផ្ញើដំណឹងបញ្ជាទិញទៅ Telegram

## រៀបចំលើ Vercel

1. **រាប់អ្នកចូលមើល**៖ Project > Storage > បង្កើត Upstash Redis ហើយ Connect ទៅ Project នេះ។
   វាបន្ថែម `KV_REST_API_URL` និង `KV_REST_API_TOKEN` ដោយស្វ័យប្រវត្តិ។
2. **Telegram**៖ Settings > Environment Variables > បន្ថែម `TELEGRAM_BOT_TOKEN` និង `TELEGRAM_CHAT_ID`។
3. Redeploy។

កុំដាក់ Token ក្នុងកូដ ព្រោះ Repository នេះជាសាធារណៈ។
