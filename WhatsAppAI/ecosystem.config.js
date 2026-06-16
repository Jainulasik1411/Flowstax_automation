/**
 * ============================================================
 *  WhatsApp AI Bot — PM2 Ready + Auto Restart
 * ============================================================
 */
module.exports = {
  apps: [
    {
      name: "whatsapp-ai-bot",
      script: "reply.js",
      cwd: "C:\\TestClaudeFile\\WhatsAppAI",
      watch: false,
      autorestart: true,
      restart_delay: 5000,
      max_restarts: 10,
      log_file: "C:\\TestClaudeFile\\WhatsAppAI\\logs\\bot.log",
      error_file: "C:\\TestClaudeFile\\WhatsAppAI\\logs\\error.log",
      out_file: "C:\\TestClaudeFile\\WhatsAppAI\\logs\\out.log",
      time: true,
    },
  ],
};
