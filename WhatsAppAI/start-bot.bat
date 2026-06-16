@echo off
cd /d C:\TestClaudeFile\WhatsAppAI
pm2 start ecosystem.config.js
pm2 save
