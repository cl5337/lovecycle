# 恋爱全周期辅助系统

## 产品概述

一款帮助情侣从相识到长期关系全流程管理的智能辅助系统，提供情感记录、沟通指导、重要日期提醒等功能。

## 核心功能

### 1. 恋爱阶段管理
- 相识期、暧昧期、热恋期、稳定期、长期关系
- 每个阶段的关键任务和建议
- 进度追踪和里程碑记录

### 2. 情感记录与分析
- 约会记录（时间、地点、活动、心情评分）
- 聊天记录摘抄
- 重要时刻相册
- 关系健康度分析（基于记录数据）

### 3. 沟通技巧指导
- 各阶段话术建议
- 冲突处理指南
- 增进感情的方法
- AI 智能建议（基于混元大模型）

### 4. 纪念日与提醒
- 重要日期管理（第一次约会、生日、纪念日等）
- 礼物建议
- 约会规划
- 定时提醒

## 用户流程

1. **注册/登录** - 邮箱或 Google 登录
2. **设置恋爱档案** - 填写双方信息、开始日期
3. **选择当前阶段** - 系统自动匹配或手动选择
4. **查看指导建议** - 根据阶段展示针对性内容
5. **记录情感时刻** - 随时记录约会和心情
6. **接收提醒** - 重要日期和纪念日提醒

## 页面结构

### 公开页面
- 首页（产品介绍、功能展示）
- 登录/注册

### 私页面（需登录）
- 仪表盘（恋爱概览、阶段进度）
- 阶段管理（当前阶段、任务清单）
- 情感记录（约会日志、心情追踪）
- 沟通指导（话术库、冲突处理）
- 纪念日管理（日期列表、提醒设置）
- 个人设置

## 数据模型

### users (用户表)
- id, email, name, avatar_url, created_at

### couples (情侣档案)
- id, user_id, partner_name, start_date, current_stage, created_at

### dates (约会记录)
- id, user_id, date, location, activity, mood_rating, notes, photos, created_at

### milestones (里程碑)
- id, user_id, title, date, stage, description, created_at

### reminders (提醒)
- id, user_id, title, date, type, notified, created_at

### messages (沟通记录)
- id, user_id, content, category, created_at

## API 端点

### 认证（TCB Auth）
- POST /api/auth/register (邮箱注册)
- POST /api/auth/login (邮箱登录)
- POST /api/auth/google (Google OAuth)

### 情侣档案
- GET /api/couple
- POST /api/couple
- PUT /api/couple/:id

### 约会记录
- GET /api/dates
- POST /api/dates
- PUT /api/dates/:id
- DELETE /api/dates/:id

### 里程碑
- GET /api/milestones
- POST /api/milestones
- PUT /api/milestones/:id
- DELETE /api/milestones/:id

### 提醒
- GET /api/reminders
- POST /api/reminders
- PUT /api/reminders/:id
- DELETE /api/reminders/:id

### 沟通指导（AI）
- POST /api/ai/advice (获取沟通建议)
