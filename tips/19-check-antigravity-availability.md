---
status: published
category: 用法技巧
title: 19 如何验证是否可用谷歌Antigravity（反重力）
description: 想用谷歌 Antigravity（反重力），先用免费账号验证能否正常登录和对话，再考虑付费。本文从会员权益讲起，按下载安装、网络报错、账号验证、扫码验证到实际对话的顺序，整理操作步骤，并说明 Pro 试用、学生优惠与付费会员的区别。
tags: [新手入门, Vibe Coding]
level: 1
date: 2026-12-02
---

# 19 如何验证是否可用谷歌Antigravity（反重力）

先用免费账号验证能否登录、正常对话，再考虑付费。

## 一、谷歌哪个会员等级能用 Antigravity？

**免费用户也能体验。**不同等级主要区别在模型、额度和刷新周期，见[官方套餐说明](https://antigravity.google/pricing)。

![原文整理的 Antigravity 会员等级、额度与刷新周期对比](./assets/19-check-antigravity-availability/membership-comparison.png){#screenshot}

注意：官方提供的试用、学生优惠，漏洞低价白嫖（50元以下的）等方式开通的pro，Antigravity（反重力）基本都不能用，需核对活动条款和实际可用模型。

图中价格和权益为原文记录，以当前官方页面为准。

## 二、下载安装，先试登录

以下沿用原文的 Chrome 浏览器操作流程。

1. 准备自己的 Google 个人账号。
2. 对照[官方 FAQ](https://antigravity.google/docs/faq)，确认已满 18 岁、所在地区受支持；账号关联地区有误时，按官方入口申请更正。
3. 打开 [Antigravity 官网](https://antigravity.google/)，下载对应系统的安装包。
4. 安装后打开客户端，选择使用 Google 账号登录。

![Antigravity 官网下载入口](./assets/19-check-antigravity-availability/official-download.png){#screenshot}

能登录 Gmail 或 Gemini，不代表 Antigravity 已可用，需继续验证。

### 遇到网络报错怎么办？

原文遇到的报错是：

```text
There was an unexpected issue setting up your account.
Post "https://oauth2.googleapis.com/token": context deadline exceeded
```

![Antigravity 登录时令牌交换超时的报错](./assets/19-check-antigravity-availability/token-exchange-timeout.png){#screenshot}

这是请求超时，单凭这条提示不能判断账号是否有资格。

把报错截图发给 Codex 或 Claude Code，请它检查网络。

::: tip Prompt
登录 Google Antigravity 时出现截图中的报错。请检查客户端的网络连接、代理设置和登录日志，判断卡在哪一步。给出适合我这台电脑的处理步骤，解释需要运行的命令；不要索要我的密码、验证码或令牌。
:::

![原文中 Codex 检查网络并给出临时启动命令的示例](./assets/19-check-antigravity-availability/codex-network-diagnosis.png){#screenshot}

图中命令针对原作者的 Mac 和代理端口，不要直接照抄。

按检查结果处理后，重新打开客户端登录。

## 三、完成账号验证

如果看到下面的提示，点击 **Verify**：

```text
Further action is required to use Antigravity
```

![Antigravity 提示验证账号，点击 Verify](./assets/19-check-antigravity-availability/verify-account.png){#screenshot}

在打开的 Google 页面中，按提示完成验证。

如果提示年龄未验证，使用官方 FAQ 中的年龄验证入口。

### 要求扫码时怎么做？

![Google 要求使用手机扫码完成验证的页面示例](./assets/19-check-antigravity-availability/google-qr-verification.png){#screenshot}

1. 保持电脑上的验证页面打开。
2. 用手机相机扫描自己页面上的二维码，按提示继续。
3. 原作者使用了已登录同一账号的 Google 官方应用辅助验证；下图是 Google App 的扫码入口。
4. 手机验证完成后，回到电脑继续。

![Google App 搜索框右侧的扫码入口](./assets/19-check-antigravity-availability/google-app-scan.png){#screenshot}

上图二维码仅作示例，请扫描自己当前页面的二维码。

## 四、确认是否真的可用

原文完成验证后，出现了以下成功页面：

![Antigravity 提示已成功完成身份认证](./assets/19-check-antigravity-availability/antigravity-verification-success.png){#screenshot}

![Google 提示身份验证成功并可返回应用](./assets/19-check-antigravity-availability/google-verification-success.png){#screenshot}

按页面提示返回客户端；如仍停在验证页，点击 **Sign in again** 重新登录。

![原作者成功进入 Antigravity 后的主界面](./assets/19-check-antigravity-availability/antigravity-home.png){#screenshot}

**进入主界面后，再发一条消息测试。**

::: tip Prompt
只回复“连接正常”，不要读取或修改任何本地文件。
:::

收到正常回复，才说明该账号当前能使用所选模型。

若提示额度用完，只能确认登录成功；按界面提示等额度恢复后再试。

若提示地区不支持或账号不符合资格，先按官方 FAQ 排查，付费不能保证解决。

## 五、确认可用后，Pro 和 Ultra 怎么选？

先看免费额度是否够用，再核对需要的模型与套餐。

![原文整理的免费版、付费 Pro 与 Ultra 可用模型对比](./assets/19-check-antigravity-availability/model-comparison.png){#screenshot}

- 日常尝试：先用免费额度。
- 需要更多额度或模型：查看付费 Pro 的当前权益。
- Pro 仍不够用：再比较 Ultra 各档位。

订阅时确认是刚才测试的同一账号，价格以结算页为准。

## 参考与推荐阅读

- [Antigravity 官方套餐说明](https://antigravity.google/pricing)
- [Antigravity 官方 FAQ：年龄、地区与账号资格](https://antigravity.google/docs/faq)
- [18 谷歌账号（Gmail）登录、安全、养号全教程](./18-gmail-login-security.md)
